let sofia = {
    firstname: "Sofia",
    lastname: "Carrozzo",
    age: 27,
    sayhello: function() {
        console.log(`buongiorno ${this.firstname} ${this.lastname}`);
    }
};
sofia.sayhello();