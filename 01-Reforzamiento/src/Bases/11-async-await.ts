import type { GiphyRandomReponse } from "./data/giphy_reponse";

const API_KEY = 'rhHIuAr2bZWlsWX3rLKNef9AVBkEfdOU';

const createImageInsideDOM = (url: string) => {
    const imgElement = document.createElement('img');
    imgElement.src = url;
    document.body.append(imgElement);
}

const getRandomGifUrl = async(): Promise<string> => {

    const reponse = await fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`);

    const { data }: GiphyRandomReponse = await reponse.json();


    return data.images.original.url;
}

// getRandomGifUrl().then((url) => createImageInsideDOM(url));
getRandomGifUrl().then(createImageInsideDOM);


// myRequest
// .then((response) => response.json())
// .then(({ data }: GiphyRandomReponse) => {
//     const imageURL = data.images.original.url;
//     createImageInsideDOM(imageURL);

    // const imageURL = data.data.images.original.url;
    // console.log(imageURL);

     // response.json().then( (data) => {
    //     console.log(data);
    // });
// })
// .catch ( (error) => {
//     console.error('Error en la peticion HTTP', error );
// });