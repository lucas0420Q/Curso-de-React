
const myPromise = new Promise<number>( (resolve, reject) => {

    setTimeout(() => {
        // Yo quiero mi dinero
        // resolve(100);
        reject('Mi amigo se perdio')
    }, 2000); // 2 segundos
})

myPromise.then((myMoney) => {
    console.log(`Tengo mi dinero ${myMoney}`);
})
.catch(( reason ) => {
    console.log(reason);
})
.finally(() => {
    console.log('Bueno continuo con mi vida')
});