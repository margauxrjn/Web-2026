
//Adding the footer dynamically on all the pages
document.getElementById("footer").innerText = "Théo Lithnouvong, Margaux Reijnen";

const app = Vue.createApp({
    //Reactive data properties
    data() {
        return {
            product: "Play-Station 14",
            description: "The future of gaming",

            brand: "Sooni",

            image: "../img/PS14.jpg",
            troll: "../HTML/troll.html",
            trollPicture: "../img/christmasElf.jpg",

            inStock: true,

            inventory: 16,

            onSale: true,

            //Possible categories for the list
            categories: ['PS14 BASIC', 'PS14 PRO', 'PS14 SUPER', "PS14 LITE"],

            //Game options (with id for different objects)
            options: [
                {
                    id: 1,
                    game: 'GTA IX', image: '../img/gta9.jpg', quandity: 10, color: 'Black'
                },
                {
                    id: 2,
                    game: 'Red Dead Redemption 4', image: '../img/rdr4.jpg', quandity: 5, color: 'White'
                },
                {
                    id: 3,
                    game: "Rocket League - Plane Edition", image: '../img/rocketLeague.jpg', quandity: 3, color: 'Red'
                }
            ],
            cart: 0,

            styles: {
                color: 'black',
                backgroundColor: 'lightyellow',
                fontStyle: 'italic',
            },
            //For the controller color list
            colors: ['Black', 'White', 'Red', 'Grey']

        };
    }, // end of data()

    methods: {
        addToCart() {
            this.cart += 1;
        },
        updateImage(image) {
            this.image = image;
        },
        removeFromCart() {
            if (this.cart > 0) {
                this.cart -= 1;
            }
        }
    },//end methods 
    computed: {
        title() {
            return this.brand + ' ' + this.product;
        }
    }
});

const mountedApp = app.mount('#app');