const reviewForm = {
    setup(props, { emit }) {
        const { ref } = Vue;
        
        const name = ref('');
        const review = ref('');
        const rating = ref(null);
        const recommend = ref(null);
        
        function onSubmit() {
            // 验证所有字段都已填写
            if (!name.value.trim()) {
                alert('请输入您的姓名');
                return;
            }
            
            if (!review.value.trim()) {
                alert('请输入评论内容');
                return;
            }
            
            if (!rating.value) {
                alert('请选择评分');
                return;
            }
            
            if (recommend.value === null) {
                alert('请选择是否推荐此产品');
                return;
            }
            
            // 所有验证通过后提交数据
            const productReview = {
                name: name.value.trim(),
                review: review.value.trim(),
                rating: rating.value,
                recommend: recommend.value
            };
            
            // 发射事件，传递表单数据
            emit('review-submitted', productReview);
            
            // 重置表单
            name.value = '';
            review.value = '';
            rating.value = null;
            recommend.value = null;
        }
        
        // 使用解构形式返回所有需要的变量和方法
        return { name, review, rating, recommend, onSubmit };
    },
    template: /*html*/ `
        <form class="review-form" @submit.prevent="onSubmit">
            <h3>Leave a review</h3>
            <label for="name">Name:</label>
            <input id="name" v-model="name">
            
            <label for="review">Review:</label>
            <textarea id="review" v-model="review"></textarea>
            
            <label for="rating">Rating:</label>
            <select id="rating" v-model.number="rating">
                <option value="">Select rating</option>
                <option>5</option>
                <option>4</option>
                <option>3</option>
                <option>2</option>
                <option>1</option>
            </select>
            
            <div class="recommend">
                <label>Would you recommend this product?</label>
                <div class="radio-group">
                    <label>
                        <input type="radio" v-model="recommend" value="yes">
                        Yes
                    </label>
                    <label>
                        <input type="radio" v-model="recommend" value="no">
                        No
                    </label>
                </div>
            </div>
            
            <button class="button" type="submit">Submit</button>
        </form>
    `
};