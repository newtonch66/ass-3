/*function signature/sample */
function newPrice(currentPrice , discount ) {
    if(typeof currentPrice !== 'number' ||  typeof discount !== 'number'){
        return 'Invalid';
    }
    if(discount < 0 || discount > 100){
        return 'Invalid';
    }
    let discountPrice = ( currentPrice * discount)/100;
    let finalPrice = (currentPrice - discountPrice);
    return finalPrice.toFixed(3);
}



