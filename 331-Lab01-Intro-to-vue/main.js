const { createApp } = Vue;
const app = createApp({
    setup() {
        // 定义响应式的购物车数据 cart - 现在是一个数组，存储产品信息
        const cart = Vue.ref([]);
        
        // 定义 premium 状态变量，控制是否为高级用户
        const premium = Vue.ref(true); // 改为 true 查看高级用户效果
        
        // 计算购物车中的产品总数
        const cartCount = Vue.computed(() => {
            return cart.value.length;
        });
        
        // 计算每种产品的数量
        const productQuantities = Vue.computed(() => {
            const quantities = {};
            cart.value.forEach(product => {
                const key = `${product.id}-${product.color || 'default'}`;
                quantities[key] = (quantities[key] || 0) + 1;
            });
            return quantities;
        });
        
        // 定义 addToCart 函数，当点击添加购物车按钮时调用
        function addToCart(product) {
            if (product) {
                // 将产品信息添加到购物车数组中
                cart.value.push(product);
                console.log('产品已添加到购物车:', product);
                console.log('当前购物车内容:', cart.value);
            }
        }
        
        // 定义 removeFromCart 函数，当点击移除购物车按钮时调用
        function removeFromCart(product) {
            if (product) {
                // 使用splice方法从购物车中移除指定的产品
                for (let i = cart.value.length - 1; i >= 0; i--) {
                    if (cart.value[i].id === product.id && cart.value[i].color === product.color) {
                        cart.value.splice(i, 1);
                        console.log('产品已从购物车移除:', product);
                        break; // 只移除第一个匹配的产品
                    }
                }
                console.log('当前购物车内容:', cart.value);
            }
        }
        
        // 存储评论的响应式数组
        const reviews = Vue.ref([]);
        
        // 处理表单提交的函数
        function onReviewSubmitted(review) {
            console.log('收到新的评论:', review);
            reviews.value.push(review);
            // 这里可以添加更多的评论处理逻辑
        }
        
        return { cart, cartCount, productQuantities, addToCart, removeFromCart, premium, reviews, onReviewSubmitted };
    }
});

// 注册组件
app.component('product-display', productDisplay);
app.component('product-details', productDetails);
app.component('review-form', reviewForm);
app.component('review-list', reviewList);

// 将应用挂载到 id 为 app 的元素上
app.mount('#app');