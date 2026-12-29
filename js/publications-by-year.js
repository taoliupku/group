// Group After PKU publications by the year in each citation.
(function () {
    function citationYear(publication) {
        var text = publication.textContent || "";
        var match = text.match(/\((19|20)\d{2}\)/);
        return match ? match[0].slice(1, 5) : "";
    }

    function groupAfterPkuByYear() {
        var root = document.getElementById("After PKU");
        if (!root || root.getAttribute("data-year-grouped") === "1") {
            return;
        }

        var publications = [];
        for (var i = 0; i < root.children.length; i++) {
            if (root.children[i].classList.contains("publication")) {
                publications.push(root.children[i]);
            }
        }
        if (!publications.length) {
            return;
        }

        var years = [];
        var groups = {};
        publications.forEach(function (publication) {
            var year = citationYear(publication) || "Other";
            if (!groups[year]) {
                groups[year] = [];
                years.push(year);
            }
            groups[year].push(publication);
        });

        years.sort(function (a, b) {
            if (a === "Other") return 1;
            if (b === "Other") return -1;
            return Number(b) - Number(a);
        });

        var fragment = document.createDocumentFragment();
        years.forEach(function (year) {
            var heading = document.createElement("h3");
            heading.className = "publication-year";
            heading.id = "after-pku-" + year;
            heading.textContent = year;
            fragment.appendChild(heading);
            groups[year].forEach(function (publication) {
                fragment.appendChild(publication);
            });
        });

        root.appendChild(fragment);
        root.setAttribute("data-year-grouped", "1");

        var sidebar = document.querySelector(".publication-sidebar");
        var afterLink = sidebar && sidebar.querySelector(".tablink");
        if (!sidebar || !afterLink) {
            return;
        }

        var nav = document.createElement("div");
        nav.className = "publication-year-nav";
        nav.id = "after-pku-year-nav";
        years.forEach(function (year) {
            var link = document.createElement("a");
            link.href = "#after-pku-" + year;
            link.textContent = year;
            nav.appendChild(link);
        });
        afterLink.insertAdjacentElement("afterend", nav);
    }

    function syncYearNav() {
        var nav = document.getElementById("after-pku-year-nav");
        var after = document.getElementById("After PKU");
        if (!nav || !after) {
            return;
        }
        nav.style.display = after.style.display === "none" ? "none" : "block";
    }

    document.addEventListener("DOMContentLoaded", function () {
        try {
            groupAfterPkuByYear();
        } catch (err) {
            return;
        }
        syncYearNav();

        var originalOpenYear = window.openYear;
        if (typeof originalOpenYear === "function") {
            window.openYear = function (evt, years) {
                originalOpenYear(evt, years);
                syncYearNav();
            };
        }
    });
})();
