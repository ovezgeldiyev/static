document.addEventListener("DOMContentLoaded", function () {
  // --- First Item (Location Search) ---
  const locationInput = document.querySelector("#inputlocation .search-input");
  const selectedValue = document.querySelector(
    "#inputlocation .selected-value"
  );
  const clearIcon = document.querySelector("#inputlocation .clear-icon");
  const locationToggleIcon = document.querySelector(
    "#inputlocation .uformItem__icon"
  );
  const locationContainer = document
    .querySelector("#inputlocation")
    .closest(".uformItem");
  const locationDropdown = document.querySelector('[data="inputlocation"]');
  const locationList = document.getElementById("js--inputlocations");
  const locationItems = locationList.querySelectorAll("li");

  // --- Second Item (Accommodation Type) ---
  const typeContainer = document
    .querySelector("#inputtyp")
    .closest(".uformItem");
  const typeSelectedValue = document.querySelector("#inputtyp .selected-value");
  const typeDropdown = document.querySelector('[data="inputyp"]');
  const typeCheckboxes = document.querySelectorAll(
    '#js--inputTyps input[type="checkbox"]'
  );

  // --- Third Item (Filter Options) ---
  const filterInput = document.getElementById("inputfilter");
  const overfilterbox = document.querySelector(".overfilterbox");

  // Function to open location dropdown
  function openLocationDropdown() {
    locationDropdown.classList.add("active");
    // Close others
    typeDropdown.classList.remove("active");
    if (overfilterbox) overfilterbox.classList.remove("active");
    document.body.classList.remove("noscroll");
  }

  // Location dropdown toggle
  const inputLocationWrapper = document.querySelector("#inputlocation");
  inputLocationWrapper.addEventListener("mousedown", function (e) {
    const isInput = e.target.classList.contains("search-input");
    const isClear = e.target.classList.contains("clear-icon");

    // Only prevent default if it's not the input or clear icon
    if (!isInput && !isClear) {
      e.preventDefault();
      openLocationDropdown();
    }
  });

  // Show dropdown when input gets focus
  locationInput.addEventListener("focus", function () {
    openLocationDropdown();
  });

  // Location search filtering
  locationInput.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase();
    locationItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(searchTerm) ? "block" : "none";
    });
  });

  // Location selection
  locationList.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
      const selectedText = e.target.textContent;
      selectedValue.textContent = selectedText;
      locationContainer.classList.add("active");
      locationInput.style.display = "none";
      selectedValue.style.display = "block";
      clearIcon.style.display = "block";
      locationToggleIcon.style.display = "none";
      locationDropdown.classList.remove("active");
    }
  });

  // Clear location selection
  clearIcon.addEventListener("click", function (e) {
    e.stopPropagation();
    locationContainer.classList.remove("active");
    selectedValue.style.display = "none";
    selectedValue.textContent = "Celá Šumava";
    clearIcon.style.display = "none";
    locationToggleIcon.style.display = "flex";
    locationInput.style.display = "block";
    locationInput.value = "";
    locationInput.focus();
    locationItems.forEach((item) => (item.style.display = "block"));
  });

  // Toggle type dropdown
  document.querySelector("#inputtyp").addEventListener("click", function () {
    const isActive = typeDropdown.classList.contains("active");
    typeDropdown.classList.toggle("active");
    // Close others
    locationDropdown.classList.remove("active");
    if (overfilterbox) overfilterbox.classList.remove("active");
    document.body.classList.remove("noscroll");
  });

  // Checkbox logic
  typeCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      const ucheck = this.closest(".ucheck");
      ucheck.classList.toggle("active", this.checked);

      const checkedBoxes = document.querySelectorAll(
        '#js--inputTyps input[type="checkbox"]:checked'
      );
      if (checkedBoxes.length === 0) {
        typeSelectedValue.textContent = "Typ ubytování";
        typeContainer.classList.remove("active");
      } else if (checkedBoxes.length === 1) {
        typeSelectedValue.textContent = checkedBoxes[0]
          .closest("li")
          .querySelector("p").textContent;
        typeContainer.classList.add("active");
      } else {
        typeSelectedValue.textContent = `Více typů (${checkedBoxes.length})`;
        typeContainer.classList.add("active");
      }
    });
  });

  // Filter box toggle
  filterInput.addEventListener("click", function () {
    if (overfilterbox) {
      const isActive = overfilterbox.classList.contains("active");
      overfilterbox.classList.toggle("active");
      document.body.classList.toggle("noscroll", !isActive);

      // Close others
      locationDropdown.classList.remove("active");
      typeDropdown.classList.remove("active");
    }
  });

  // Click outside closes all
  document.addEventListener("mousedown", function (e) {
    setTimeout(() => {
      if (
        !e.target.closest(".uformItem__input") &&
        !e.target.closest(".udrop") &&
        !e.target.closest(".overfilterbox")
      ) {
        locationDropdown.classList.remove("active");
        typeDropdown.classList.remove("active");
        if (overfilterbox) overfilterbox.classList.remove("active");
        document.body.classList.remove("noscroll");
      }
    }, 0);
  });
});
