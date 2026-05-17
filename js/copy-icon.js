//*
        const btn = document.querySelector(".copy-btn");

        btn.addEventListener("click", async () => {
        //console.log("debug");
        const code = document.querySelector("pre").innerText;

        await navigator.clipboard.writeText(code);

        btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <path d="M20 6 9 17l-5-5"/> </svg>';

        setTimeout(() => {
            btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <rect x="9" y="9" width="13" height="13" rx="2"/> <path d="M5 15H4a2 2 0 0 1-2-2V4 a2 2 0 0 1 2-2h9 a2 2 0 0 1 2 2v1"/></svg>';
        }, 1500);
    }); //*/