"use strict";

const getElement = selector => document.querySelector(selector);

const showLoginDiv = () => {
    getElement("#login").classList.remove("hide");
    getElement("#user").focus();
};

const hideLoginDiv = () => {
    getElement("#login").classList.add("hide");
    getElement("#user").value = "";
    getElement("#message").textContent = "";
};

const showLogoutDiv = () => {
    getElement("#logout").classList.remove("hide");
    getElement("#btn_logout").focus();
};

const hideLogoutDiv = () => {
    getElement("#logout").classList.add("hide");
    getElement("#name").textContent = "";
};

document.addEventListener("DOMContentLoaded", () => {
    const savedUser = localStorage.getItem("username");

    if (savedUser) {
        getElement("#name").textContent = savedUser;
        hideLoginDiv();
        showLogoutDiv();
    } else {
        showLoginDiv();
        hideLogoutDiv();
    }

    getElement("#btn_login").addEventListener("click", () => {
        const userName = getElement("#user").value.trim();

        if (userName === "") {
            return;
        }

        localStorage.setItem("username", userName);

        getElement("#name").textContent = userName;
        hideLoginDiv();
        showLogoutDiv();
    });

    getElement("#btn_logout").addEventListener("click", () => {
        localStorage.removeItem("username");

        hideLogoutDiv();
        showLoginDiv();
    });
});