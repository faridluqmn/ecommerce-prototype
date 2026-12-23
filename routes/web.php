<?php

use Illuminate\Support\Facades\Route;

/*
| Ruang Seduh — prototype e-commerce statis.
| - '/'     : Halaman brand profile (Editorial Industrial-Minimalist) + preview produk.
| - '/toko' : Halaman e-commerce / marketplace lengkap ala Kick Avenue.
| Seluruh data (produk, keranjang, pesanan, sesi admin demo) dikelola di
| browser via localStorage/sessionStorage oleh public/js/app.js.
*/

Route::view('/', 'shop.index')->name('home');
Route::view('/toko', 'shop.market')->name('market');
