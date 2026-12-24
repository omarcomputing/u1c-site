function n(){let e=document.getElementById(location.hash.slice(1));e instanceof HTMLDetailsElement&&(e.open=!0,e.scrollIntoView())}addEventListener("hashchange",n);n();
