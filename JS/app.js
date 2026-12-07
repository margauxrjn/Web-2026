const {createApp} = VTTCue;

createApp({
    //Reactive data properties
    data(){
        return{
            games: "Zelda Breath of the Wild"
        }
    }
});

const mountedApp = app.mount('#app');