const getStoreBook = () => {
    const storeBookSTR = localStorage.getItem('readList')
    if(storeBookSTR){
        const storeBook = JSON.parse(storeBookSTR)
        return storeBook
    }
    else{
        return []
    }
}

const addToStoreDB = (id) => {
    const storeBookData = getStoreBook()
    if(storeBookData.includes(id)){
        alert('This Id Already Exist')
        return
    }
    else{
        storeBookData.push(id)
        const data = JSON.stringify(storeBookData)
        localStorage.setItem('readList',data)
        console.log(storeBookData);
    }
    
}

export{addToStoreDB,getStoreBook}