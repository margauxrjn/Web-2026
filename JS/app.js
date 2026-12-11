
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

            inventory: 0,

            onSale: true,

            //Possible categories for the list
            categories: ['PS14 BASIC', 'PS14 PRO', 'PS14 SUPER', "PS14 LITE"],

            //Game options (with id for different objects)
            options: [
                {
                    id: 1,
                    game: 'Black controller', image: '../img/bm.jpeg', quantity: 10, color: 'Black'
                },
                {
                    id: 2,
                    game: 'White controller', image: '../img/wm.jpeg', quantity: 5, color: 'White'
                },
                {
                    id: 3,
                    game: "Red controller", image: '../img/rm.jpeg', quantity: 3, color: 'Red'
                },
                {
                    id: 4,
                    game: "Gray Controller", image: '../img/gm.jpeg', quantity: 0, color: 'Grey'
                }
            ],
            games: [
                {
                    id: 1,
                    game: 'GTA 9', image: '../img/gta9.jpeg', quantity: 98,
                },
                {
                    id: 2,
                    game: 'Red Dead Redemption 4', image: '../img/rdr4.jpg.jpeg', quantity: 48,
                },
                {
                    id: 3,
                    game: 'rocket league 2', image: '../img/rocketleague.jpg.jpeg', quantity: 15,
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