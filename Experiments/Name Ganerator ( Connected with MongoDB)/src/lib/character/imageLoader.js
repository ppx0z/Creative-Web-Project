//this js file loads images and remembers which images have been requested
//it prevents unnecessary repeated image loading request by using a cache
const imageCache = new Map();

//function that loads an image using its URL (src)
export function loadImage(src) {

    // checks if the image has been requested
    if (imageCache.has(src)) {
    
        // if it has, returns the previously stored promise
        return imageCache.get(src);
    }

    //creates a promise to handle the image loading process
    const promise = new Promise((resolve, reject) => {
       
        const image = new Image();

        
        image.onload = () => resolve(image);

       
        image.onerror = () => reject( new Error (`Failed to load ${src}`));


        //sets the image URL to start loading the image
        image.src = src;
    });

    //stores the promise in the cache using the image URL as the key
    imageCache.set(src, promise);

    return promise;
}