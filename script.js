const BASE_URL = `https://hacker-news.firebaseio.com/v0/`;

class FetchClient{
    get(path){
        return fetch(path,{method:`GET`}).then((res) => {
    if (!res.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
    }

    return res.json();
})
    }
}

class XHRClient{
    
    get(path){
        const response = () => new Promise((resolve,reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open(`GET`,path);
            xhr.responseType = "json";
            xhr.onload = () => resolve(xhr.response);
            xhr.onerror = () => reject(xhr.status);
            xhr.send()
        })
        return response()
    }

}


class HackerNewsController{ 
    
    constructor(method){
        this.method = new method();
    }
    

    async getUser(username){
        const resPromise = await this.method.get(BASE_URL+`user/${username}.json`);
        return resPromise;
    }

    async getItemByID(id){
        const resPromise = await this.method.get(BASE_URL+`item/${id}.json`);
        return resPromise;
    }

    async getBestStories(){
        const resPromise = await this.method.get(BASE_URL+`beststories.json`);
        return resPromise;
    }

    async getBestStory(){
        const data = await this.getBestStories();
        return this.getItemByID(data[0]);
    }

    async getAuthorBestStory(){
        const story_data = await this.getBestStory();
        return this.getUser(story_data["by"])
    }
}

let testfetch = new HackerNewsController(FetchClient);
let result_story_fetch = testfetch.getBestStory().then((res) => console.log(res));
let result_author_fetch = testfetch.getAuthorBestStory().then((res) => console.log(res));


let testXHR = new HackerNewsController(XHRClient);
let result_story_xhr = testfetch.getBestStory().then((res) => console.log(res));
let result_author_xhr = testfetch.getAuthorBestStory().then((res) => console.log(res))