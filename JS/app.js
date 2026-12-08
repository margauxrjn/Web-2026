
//Adding the footer dynamically on all the pages
document.getElementById("footer").innerText = "Théo Lithnouvong, Margaux Reijnen";

const app = Vue.createApp({
    //Reactive data properties
    data(){
        return{
            product : "Play-Station 14",
            description :"The future of gaming",
            image : "../img/PS14.jpg",
            troll : "../HTML/troll.html",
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
                    game: 'GTA IX'
                },
                {
                    id: 2,
                    game: 'Red Dead Redemption 4'
                },
                {
                    id: 3,
                    game: "Rocket League - Plane Edition"
                }
            ],

            //For the controller color list
            colors: ['Black', 'White', 'Red', 'Grey']

        };
    }
});

const mountedApp = app.mount('#app');