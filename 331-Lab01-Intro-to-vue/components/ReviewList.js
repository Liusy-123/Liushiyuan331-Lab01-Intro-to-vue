const reviewList = {
    props: {
        reviews: {
            type: Array,
            required: true
        }
    },
    template: /*html*/ `
        <div class="review-list">
            <h3>Reviews</h3>
            <div v-if="reviews.length === 0" class="no-reviews">
                No reviews yet.
            </div>
            <div v-for="(review, index) in reviews" :key="index" class="review-item">
                <div class="review-name">{{ review.name }}</div>
                <div class="review-rating">Rating: {{ review.rating }}</div>
                <div class="review-recommend">Recommendation: {{ review.recommend === 'yes' ? 'Yes' : 'No' }}</div>
                <div class="review-text">{{ review.review }}</div>
            </div>
        </div>
    `
};