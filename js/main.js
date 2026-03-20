function showRegister() {
    document.querySelector('.login-container').classList.add('d-none');
    document.querySelector('.reg-container').classList.remove('d-none');
}

function showLogin() {
    document.querySelector('.reg-container').classList.add('d-none');
    document.querySelector('.login-container').classList.remove('d-none');
}

function gotoHome(){
    window.location='home.html';
}

function gotoSearch(){
    window.location= 'advancedSearch.html';
}

function gotoCart(){
    window.location='cart.html';
}

function gotoWishlist(){
    window.location= 'wishlist.html';
}

function gotoDashboard(){
    window.location= 'dashboard.html';
}

function gotoProfile(){
    window.location= 'profile.html';
}

function gotoSingleProductView(){
    window.location= 'singleProductView.html';
}

function gotoOrders(){
    window.location= 'orders.html';
}

function gotoInvoice(){
    window.location= 'invoice.html';
}


function showSection(name) {
    document.querySelectorAll('.dashboard-sec').forEach(sec => {
        sec.style.display = 'none';
    });

    document.querySelectorAll('.dashboard-side-bar-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    const target = document.getElementById('sec-' + name);
    if (target) target.style.display = 'block';

    event.currentTarget.classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.dash-sec').forEach(sec => {
        sec.style.display = 'none';
    });
    const defaultSec = document.getElementById('sec-dashboard');
    if (defaultSec) defaultSec.style.display = 'block';
});