{{-- Layout utama Ruang Seduh --}}
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>@yield('title', 'Ruang Seduh — Perlengkapan Seduh Kopi Rumahan & Biji Kopi Pilihan')</title>
  <meta name="description" content="Ruang Seduh: toko perlengkapan seduh kopi rumahan dan biji kopi pilihan.">
  <meta name="theme-color" content="#16120F">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%2316120F'/%3E%3Cpath d='M18 26h24v10a12 12 0 0 1-12 12h0a12 12 0 0 1-12-12z' fill='none' stroke='%23fff' stroke-width='3'/%3E%3Cpath d='M42 30h3a5 5 0 0 1 0 10h-3' fill='none' stroke='%23fff' stroke-width='3'/%3E%3C/svg%3E">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

  {{-- Tailwind CSS via CDN (tanpa build tool) --}}
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
          },
          colors: { ink: '#141210', muted: '#6E6A65', line: '#E6E4DF', surface: '#F4F4F2', espresso: '#16120F' }
        }
      }
    };
  </script>
  <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>
<body class="bg-white font-sans text-ink antialiased" data-page="@yield('page', 'home')">
  <a href="#katalog" class="skip-link">Lewati ke katalog</a>

  @hasSection('navbar')
    @yield('navbar')
  @else
    @include('partials.navbar')
  @endif

  @yield('content')

  @include('partials.footer')
  @include('partials.modals')

  <div id="toast-root" class="toast-root" aria-live="polite" aria-atomic="false"></div>

  <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
  <script src="{{ asset('js/data.js') }}"></script>
  <script src="{{ asset('js/app.js') }}"></script>
</body>
</html>
