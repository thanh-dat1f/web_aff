import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { FaPlus, FaTimes, FaCloudUploadAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Rating from '../common/Rating';
import Button from '../common/Button';
import './ReviewForm.css';

const ReviewForm = ({ productId, onSubmit, loading = false }) => {
    const [formData, setFormData] = useState({
        rating: 0,
        title: '',
        content: '',
        pros: [''],
        cons: [''],
        images: []
    });

    const [errors, setErrors] = useState({});

    const handleRatingChange = (value) => {
        setFormData({ ...formData, rating: value });
        if (errors.rating) {
            setErrors({ ...errors, rating: null });
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) {
            setErrors({ ...errors, [name]: null });
        }
    };

    const handleArrayChange = (type, index, value) => {
        const newArray = [...formData[type]];
        newArray[index] = value;
        setFormData({ ...formData, [type]: newArray });
    };

    const handleAddItem = (type) => {
        setFormData({ ...formData, [type]: [...formData[type], ''] });
    };

    const handleRemoveItem = (type, index) => {
        const newArray = formData[type].filter((_, i) => i !== index);
        setFormData({ ...formData, [type]: newArray });
    };

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);

        // Validate file size and type
        const validFiles = files.filter(file => {
            if (!file.type.startsWith('image/')) {
                toast.error(`${file.name} is not an image`);
                return false;
            }
            if (file.size > 5 * 1024 * 1024) { // 5MB
                toast.error(`${file.name} is too large (max 5MB)`);
                return false;
            }
            return true;
        });

        // Convert to base64 or URL (in real app, upload to server)
        validFiles.forEach(file => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({
                    ...prev,
                    images: [...prev.images, reader.result]
                }));
            };
            reader.readAsDataURL(file);
        });
    };

    const handleRemoveImage = (index) => {
        setFormData({
            ...formData,
            images: formData.images.filter((_, i) => i !== index)
        });
    };

    const validate = () => {
        const newErrors = {};

        if (formData.rating === 0) {
            newErrors.rating = 'Please select a rating';
        }

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        }

        if (!formData.content.trim()) {
            newErrors.content = 'Review content is required';
        } else if (formData.content.trim().length < 50) {
            newErrors.content = 'Review must be at least 50 characters';
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Clean up empty pros/cons
        const cleanedData = {
            ...formData,
            productId,
            pros: formData.pros.filter(p => p.trim()),
            cons: formData.cons.filter(c => c.trim())
        };

        try {
            await onSubmit(cleanedData);
            // Reset form
            setFormData({
                rating: 0,
                title: '',
                content: '',
                pros: [''],
                cons: [''],
                images: []
            });
            toast.success('Review submitted successfully!');
        } catch (error) {
            toast.error(error.message || 'Failed to submit review');
        }
    };

    return (
        <form className="review-form" onSubmit={handleSubmit}>
            <h2 className="review-form-title">Write a Review</h2>

            {/* Rating */}
            <div className="review-form-group">
                <label className="review-form-label">
                    Your Rating <span className="required">*</span>
                </label>
                <Rating
                    value={formData.rating}
                    onChange={handleRatingChange}
                    size="large"
                />
                {errors.rating && <span className="review-form-error">{errors.rating}</span>}
            </div>

            {/* Title */}
            <div className="review-form-group">
                <label className="review-form-label" htmlFor="title">
                    Review Title <span className="required">*</span>
                </label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Sum up your experience"
                    className={`review-form-input ${errors.title ? 'error' : ''}`}
                />
                {errors.title && <span className="review-form-error">{errors.title}</span>}
            </div>

            {/* Content */}
            <div className="review-form-group">
                <label className="review-form-label" htmlFor="content">
                    Your Review <span className="required">*</span>
                </label>
                <textarea
                    id="content"
                    name="content"
                    value={formData.content}
                    onChange={handleInputChange}
                    placeholder="Share your thoughts about this product (minimum 50 characters)"
                    rows="5"
                    className={`review-form-textarea ${errors.content ? 'error' : ''}`}
                />
                <div className="review-form-char-count">
                    {formData.content.length} / 50 characters minimum
                </div>
                {errors.content && <span className="review-form-error">{errors.content}</span>}
            </div>

            {/* Pros */}
            <div className="review-form-group">
                <label className="review-form-label">Pros (Optional)</label>
                {formData.pros.map((pro, index) => (
                    <div key={index} className="review-form-list-item">
                        <input
                            type="text"
                            value={pro}
                            onChange={(e) => handleArrayChange('pros', index, e.target.value)}
                            placeholder="Add a positive point"
                            className="review-form-input"
                        />
                        {formData.pros.length > 1 && (
                            <button
                                type="button"
                                onClick={() => handleRemoveItem('pros', index)}
                                className="review-form-remove-btn"
                            >
                                <FaTimes />
                            </button>
                        )}
                    </div>
                ))}
                <button
                    type="button"
                    onClick={() => handleAddItem('pros')}
                    className="review-form-add-btn"
                >
                    <FaPlus /> Add Pro
                </button>
            </div>

            {/* Cons */}
            <div className="review-form-group">
                <label className="review-form-label">Cons (Optional)</label>
                {formData.cons.map((con, index) => (
                    <div key={index} className="review-form-list-item">
                        <input
                            type="text"
                            value={con}
                            onChange={(e) => handleArrayChange('cons', index, e.target.value)}
                            placeholder="Add a negative point"
                            className="review-form-input"
                        />
                        {formData.cons.length > 1 && (
                            <button
                                type="button"
                                onClick={() => handleRemoveItem('cons', index)}
                                className="review-form-remove-btn"
                            >
                                <FaTimes />
                            </button>
                        )}
                    </div>
                ))}
                <button
                    type="button"
                    onClick={() => handleAddItem('cons')}
                    className="review-form-add-btn"
                >
                    <FaPlus /> Add Con
                </button>
            </div>

            {/* Images */}
            <div className="review-form-group">
                <label className="review-form-label">Images (Optional)</label>
                <div className="review-form-images">
                    {formData.images.map((image, index) => (
                        <div key={index} className="review-form-image-preview">
                            <img src={image} alt={`Preview ${index + 1}`} />
                            <button
                                type="button"
                                onClick={() => handleRemoveImage(index)}
                                className="review-form-image-remove"
                            >
                                <FaTimes />
                            </button>
                        </div>
                    ))}
                    {formData.images.length < 5 && (
                        <label className="review-form-upload">
                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handleImageUpload}
                                style={{ display: 'none' }}
                            />
                            <FaCloudUploadAlt />
                            <span>Upload Photos</span>
                        </label>
                    )}
                </div>
                <p className="review-form-help">Max 5 images, 5MB each</p>
            </div>

            {/* Submit */}
            <Button
                type="submit"
                variant="primary"
                size="large"
                fullWidth
                loading={loading}
            >
                Submit Review
            </Button>
        </form>
    );
};

ReviewForm.propTypes = {
    productId: PropTypes.string.isRequired,
    onSubmit: PropTypes.func.isRequired,
    loading: PropTypes.bool
};

export default ReviewForm;
