class Usefetch{
    get(url){
        const response = fetch(url+`beststories.json`,{method:`GET`});
        return response.then((res) => res.json()).catch((err) => console.log(err))
    }
}

class UseXHR{
    _xhr = new XMLHttpRequest();
    get(url){
        const response = (url) => new Promise((resolve,reject) => {
            this._xhr.open(`GET`,url+`beststories.json`);
            this._xhr.responseType = "json";
            this._xhr.onload = () => resolve(this._xhr.response);
            this._xhr.onerror = () => reject(this._xhr.status);
            this._xhr.send()
        })
        return response(url)

    }
}


class Controller{
    url = `https://hacker-news.firebaseio.com/v0/`;
    
    constructor(method){
        this.method = new method();
    }

    async get(){
        const data = await this.method.get(this.url);
        console.log(data);
    }
}

testfetch = new Controller(Usefetch);
testfetch.get();

testXHR = new Controller(UseXHR);
testXHR.get();