/*function signature/sample */
function gonoVote(array) {
    if(!Array.isArray(array)){
        return 'Invalid';
    }
    let ha = 0;
    let na = 0;
    
    for(let arra of array){
        if ( arra === 'ha'){
            ha++;
        }
        else if(arra === 'na'){
            na++;
        }
    }

    if(ha > na){
        return true;
    }
    else if(ha === na){
        return 'equal';
    }
    else{
        return false;
    }
}

gonoVote(["ha", "na", "ha", "na"]); 
gonoVote(["ha", "na", "na"]);       
gonoVote(["ha", "ha", "ha", "na"]); 
gonoVote("ha, na");                 
gonoVote(12345);   
    


