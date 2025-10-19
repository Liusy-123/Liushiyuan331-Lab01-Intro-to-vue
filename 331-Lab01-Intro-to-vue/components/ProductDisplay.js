const { ref, computed } = Vue;

const productDisplay = {
    template: /*html*/ `
        <div class="product-display">
            <div class="product-container">
                <div class="product-image">
                    <img :src="image" :class="{ 'out-of-stock-image': inStock <= 0 }">
                </div>
            </div>
            <div class="product-info">
                <h1><a :href="productLink">{{ title }}</a></h1>
                <p v-if="onSale" style="color: red;">{{ title }} is on Sale!</p>
                <p v-if="inStock > 10">In Stock</p>
                <p v-else-if="inStock <= 10 && inStock > 0">Almost out of Stock</p>
                <p v-else>Out of Stock</p>
                <p>Shipping: {{shipping}}</p>
                <!-- 使用新的 product-details 组件显示产品详情 -->
                <product-details :details="details"></product-details>
                
                <div v-for="(variant, index) in variants" :key="variant.id" 
                     @mouseover="updateVariant(index)" 
                     class="color-circle" 
                     :style="{ backgroundColor: variant.color }">
                </div>
                
                <!-- 点击按钮时调用 addToCart 方法，该方法会发射 add-to-cart 事件 -->
                <div style="display: flex; gap: 20px; align-items: center;">
                    <button class="button" 
                            :disabled="inStock <= 0" 
                            @click="addToCart" 
                            :class="{ disabledButton: inStock <= 0 }">
                        Add To Cart
                    </button>
                    <button class="button" 
                            @click="removeFromCart">
                        Remove From Cart
                    </button>
                </div>
            </div>
        </div>
    `,
    props: {
        premium: Boolean
    },
    emits: ['add-to-cart', 'remove-from-cart'], // 明确声明组件发射的事件
    setup(props, { emit }) {
        const shipping = computed(() => {
            if (props.premium) return 'Free';
            return 30;
        });
        
        function addToCart() {
            // 获取当前选中的变体
            const selectedVariantObj = variants.value[selectedVariant.value];
            
            // 准备要传递的数据
            const productData = {
                id: selectedVariantObj.id,
                title: title.value,
                image: selectedVariantObj.image,
                color: selectedVariantObj.color,
                quantity: 1 // 默认添加1个
            };
            
            // 发射add-to-cart事件并传递产品数据
            emit('add-to-cart', productData);
        }
        
        function removeFromCart() {
            // 获取当前选中的变体
            const selectedVariantObj = variants.value[selectedVariant.value];
            
            // 准备要传递的数据
            const productData = {
                id: selectedVariantObj.id,
                color: selectedVariantObj.color
            };
            
            // 发射remove-from-cart事件并传递产品数据
            emit('remove-from-cart', productData);
        }

        const product = ref('socks');
        const brand = ref('SE 331');
        const productLink = ref('https://www.camt.cmu.ac.th');
        const inventory = ref(100);
        const onSale = ref(true);
        const details = ref([
            '50% cotton',
            '30% wool',
            '20% polyester'
        ]);
        const variants = ref([
            { id: 2234, color: 'green', image: './assets/images/socks_green.jpg', quantity: 50 },
            { id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg', quantity: 0 }
        ]);
        const selectedVariant = ref(0);

        function updateVariant(index) {
            selectedVariant.value = index;
        }

        const image = computed(() => variants.value[selectedVariant.value].image);
        const inStock = computed(() => variants.value[selectedVariant.value].quantity);
        const title = computed(() => brand.value + ' ' + product.value);

        return {
            title,
            image,
            inStock,
            inventory,
            onSale,
            details,
            variants,
            updateVariant,
            productLink,
            shipping,
            addToCart,
            removeFromCart
        }
    }
};