
import { useState } from "react";
import { supabase } from "../lib/supabase";
import "../styles/Reviews.css";

export default function Reviews() {
  const [form, setForm] = useState({
    client_name: "",
    business_name: "",
    service: "",
    rating: 5,
    review: "",
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleImages = (event) => {
    const selected = Array.from(event.target.files || []);

    if (selected.length > 5) {
      setError("You can upload a maximum of 5 images.");
      event.target.value = "";
      return;
    }

    const valid = selected.every(
      (file) =>
        ["image/jpeg", "image/png", "image/webp"].includes(file.type) &&
        file.size <= 5 * 1024 * 1024
    );

    if (!valid) {
      setError("Use JPG, PNG or WEBP images under 5 MB each.");
      event.target.value = "";
      return;
    }

    setError("");
    setImages(selected);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const imageUrls = [];

      for (const file of images) {
        const extension = file.name.split(".").pop().toLowerCase();
        const filePath = `reviews/${crypto.randomUUID()}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from("client-review-images")
          .upload(filePath, file, {
            contentType: file.type,
            upsert: false,
          });

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
          .from("client-review-images")
          .getPublicUrl(filePath);

        imageUrls.push(data.publicUrl);
      }

      const { error: insertError } = await supabase
        .from("client_reviews")
        .insert({
          ...form,
          business_name: form.business_name.trim() || null,
          image_urls: imageUrls,
          status: "pending",
        });

      if (insertError) throw insertError;

      setForm({
        client_name: "",
        business_name: "",
        service: "",
        rating: 5,
        review: "",
      });

      setImages([]);
      event.target.reset();

      setMessage(
        "Thank you! Your review has been submitted and is awaiting approval."
      );
    } catch (err) {
      console.error("Review submission error:", err);
      setError(err.message || "Unable to submit your review. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="reviews-section" id="reviews">
      <div className="reviews-container">
        <div className="reviews-heading">
          <span className="reviews-eyebrow">YOUR EXPERIENCE MATTERS</span>
          <h2>Share Your <span>Experience</span></h2>
          <p>
            Your feedback inspires us to create better solutions.
            Tell us about your experience with MEDHA KRUTHI.
          </p>
        </div>

        <form className="review-form" onSubmit={handleSubmit}>
          <div className="review-form-grid">
            <label>
              Client Name *
              <input
                type="text"
                value={form.client_name}
                onChange={(e) =>
                  updateField("client_name", e.target.value)
                }
                placeholder="Enter your name"
                maxLength={100}
                required
              />
            </label>

            <label>
              Business / Organization
              <input
                type="text"
                value={form.business_name}
                onChange={(e) =>
                  updateField("business_name", e.target.value)
                }
                placeholder="Optional"
                maxLength={150}
              />
            </label>
          </div>

          <label>
            Service Received *
            <input
              type="text"
              value={form.service}
              onChange={(e) => updateField("service", e.target.value)}
              placeholder="Example: Website Development"
              maxLength={150}
              required
            />
          </label>

          <div className="review-rating">
            <span>Your Rating *</span>
            <div className="review-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={star <= form.rating ? "active" : ""}
                  onClick={() => updateField("rating", star)}
                  aria-label={`Rate ${star} out of 5`}
                  aria-pressed={form.rating === star}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <label>
            Your Review *
            <textarea
              value={form.review}
              onChange={(e) => updateField("review", e.target.value)}
              placeholder="Tell us about your experience..."
              rows={5}
              maxLength={2000}
              required
            />
          </label>

          <label>
            Upload Photos (Optional, maximum 5)
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handleImages}
            />
            <small>
              JPG, PNG or WEBP. Maximum 5 MB per image.
            </small>
          </label>

          {images.length > 0 && (
            <p className="selected-images">
              {images.length} image(s) selected
            </p>
          )}

          {error && <p className="review-error">{error}</p>}
          {message && <p className="review-success">{message}</p>}

          <button
            className="review-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Your Review"}
          </button>

          <p className="review-note">
            Reviews are published after verification and approval.
          </p>
        </form>
      </div>
    </section>
  );
}
