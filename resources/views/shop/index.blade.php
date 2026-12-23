@extends('layouts.app')

@section('content')
  {{-- VIEW: BERANDA (hero, filosofi, katalog, unggulan, jaminan) --}}
  <main id="view-home">
    @include('shop.sections.hero')
    @include('shop.sections.philosophy')
    @include('shop.sections.catalog')
    @include('shop.sections.featured')
    @include('shop.sections.guarantee')
  </main>

  {{-- VIEW: CHECKOUT (dirender oleh public/js/app.js) --}}
  <main id="view-checkout" class="hidden min-h-screen bg-white pb-20 pt-24 lg:pt-28">
    <div class="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
      <div id="checkout-content"></div>
    </div>
  </main>

  {{-- VIEW: ADMIN (dirender oleh public/js/app.js) --}}
  <main id="view-admin" class="hidden min-h-screen bg-white pb-20 pt-24 lg:pt-28">
    <div class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
      <div id="admin-content"></div>
    </div>
  </main>
@endsection
