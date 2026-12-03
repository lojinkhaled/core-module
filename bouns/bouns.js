function findpositive(arr,k){
    let left=0;
    let right=arr.length-1;
    while(left<=right){
        let mid=Math.floor((left+right)/2); 
        let miss=arr[mid]-(mid+1);
        if(miss<k){
            left=mid+1;
        }else{
            right=mid-1;
        }   }
        return left+k;
    
}
console.log(findpositive([2,3,4,7,11],5));