

const app = Vue.createApp({
    //Reactive data properties
    data(){
        return{
            console : "PS14",
            url : "../img/ps14.png"
        };
    }
});

const mountedApp = app.mount('#app');