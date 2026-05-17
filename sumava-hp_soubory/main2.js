document.addEventListener("DOMContentLoaded", function () {
  const uform = document.querySelector(".uform.variant2");
  if (!uform) return;

  // --- Lokalita (Destination) ---
  const locationInput = uform.querySelector('.uformItem__search input[type="search"]');
  const selectedValue = uform.querySelector("#inputlocation .selected-value");
  const locationToggleIcon = uform.querySelector("#inputlocation .uformItem__icon");
  const locationContainer = uform.querySelector("#inputlocation").closest(".uformItem");
  const locationDropdown = uform.querySelector('[data="inputlocation"]');
  const locationList = uform.querySelector("#js--inputlocations");
  const locationItems = locationList.querySelectorAll("li");

  let currentSelectedValue = selectedValue.textContent.trim(); // to track selected destination

  // --- Typ ubytování (Accommodation Type) ---
  const typeContainer = uform.querySelector("#inputtyp")?.closest(".uformItem");
  const typeSelectedValue = uform.querySelector("#inputtyp .selected-value");
  const typeDropdown = uform.querySelector('[data="inputyp"]');
  const typeCheckboxes = uform.querySelectorAll('#js--inputTyps input[type="checkbox"]');

  // --- Filter Options ---
  const filterInput = uform.querySelector("#inputfilter");
  const overfilterbox = document.querySelector(".overfilterbox");

  // Open location dropdown
  function openLocationDropdown() {
    locationDropdown.classList.add("active");
    typeDropdown?.classList.remove("active");
    overfilterbox?.classList.remove("active");
    document.body.classList.remove("noscroll");
    locationInput.focus();

    // Re-mark selected li
    locationItems.forEach(li => {
      const liText = li.textContent.trim();
      li.classList.toggle("active", liText === currentSelectedValue);
    });
  }

  // Click to toggle dropdown
  const inputLocationWrapper = uform.querySelector("#inputlocation");
  inputLocationWrapper.addEventListener("mousedown", function (e) {
    const isSearchInput = e.target.closest(".uformItem__search input");

    if (!isSearchInput) {
      e.preventDefault();
      openLocationDropdown();
    }
  });

  // Focus input opens dropdown
  locationInput.addEventListener("focus", function () {
    openLocationDropdown();
  });

  // Filter items
  locationInput.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase();
    locationItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(searchTerm) ? "block" : "none";
    });
  });

  // Select item
  locationList.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
      const selectedText = e.target.textContent.trim();
      selectedValue.textContent = selectedText;
      currentSelectedValue = selectedText;

      locationItems.forEach(item => item.classList.remove("active"));
      e.target.classList.add("active");

      locationContainer.classList.add("active");
      locationDropdown.classList.remove("active");
    }
  });

  // Toggle type dropdown
  uform.querySelector("#inputtyp")?.addEventListener("click", function () {
    const isActive = typeDropdown.classList.contains("active");
    typeDropdown.classList.toggle("active");
    locationDropdown.classList.remove("active");
    overfilterbox?.classList.remove("active");
    document.body.classList.remove("noscroll");
  });

  // Checkbox logic
  typeCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      const ucheck = this.closest(".ucheck");
      ucheck.classList.toggle("active", this.checked);

      const checked = uform.querySelectorAll(
        '#js--inputTyps input[type="checkbox"]:checked'
      );
      if (checked.length === 0) {
        typeSelectedValue.textContent = "Typ ubytování";
        typeContainer.classList.remove("active");
      } else if (checked.length === 1) {
        typeSelectedValue.textContent = checked[0]
          .closest("li")
          .querySelector("p").textContent;
        typeContainer.classList.add("active");
      } else {
        typeSelectedValue.textContent = `Více typů (${checked.length})`;
        typeContainer.classList.add("active");
      }
    });
  });

  // Filter box toggle
  filterInput?.addEventListener("click", function () {
    if (overfilterbox) {
      const isActive = overfilterbox.classList.contains("active");
      overfilterbox.classList.toggle("active");
      document.body.classList.toggle("noscroll", !isActive);
      locationDropdown.classList.remove("active");
      typeDropdown.classList.remove("active");
    }
  });

  // Global close handler
  document.addEventListener("mousedown", function (e) {
    setTimeout(() => {
      if (
        !e.target.closest(".uformItem__input") &&
        !e.target.closest(".udrop") &&
        !e.target.closest(".overfilterbox")
      ) {
        locationDropdown.classList.remove("active");
        typeDropdown?.classList.remove("active");
        overfilterbox?.classList.remove("active");
        document.body.classList.remove("noscroll");
      }
    }, 0);
  });
});
