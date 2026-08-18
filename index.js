function add(){
    const value =2+2
    console.log (value);
    setTimeout (()=>{
        console.log("timeout");

    },100);
    console.log("complete");

}
add();