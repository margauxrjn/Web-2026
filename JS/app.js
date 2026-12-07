

const app = Vue.createApp({
    //Reactive data properties
    data(){
        return{
            gaming : "Zelda Breath of the Wild"
        };
    }
});

const mountedApp = app.mount('#app');