let car ={
    Brand:"bmw",
    Model:"x5",

    start:function(){
        console.log("Start the car : " +car.Brand);
        console.log("Start the car : " +car.Model);
    },

    stop:function(){
        console.log("Stop the car : " +car.Brand);
        console.log("Stop the car : " +car.Model);
    }

}

car.start();
car.stop();