export const Storage = {
    save(city) {
        localStorage.setItem("lastCity", city);
    },
    get() {
        return localStorage.getItem("lastCity");
    }
};