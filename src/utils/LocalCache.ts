export  const setCahe = (key:string,value:any)=>{
    window.localStorage.setItem(key,JSON.stringify(value));
}
export const getCahe = (key:string) => {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : undefined;
}
export const deleteCahe = (key:string) => {
    window.localStorage.removeItem(key);
}
export const clearCache = () => {
    window.localStorage.clear();
}
