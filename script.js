const btn = document.querySelector(".btn");
const surah = document.querySelector(".surah");
const ayah = document.querySelector(".ayah");
const loading = document.querySelector(".loading");

async function getAyah() {
  const random = Math.floor(Math.random() * 6236) + 1;
  try {
    btn.disabled = true;
    loading.classList.remove("hidden");
    ayah.classList.add("hidden");
    surah.classList.add("hidden");

    const response = await fetch(
      `https://api.alquran.cloud/v1/ayah/${random}/quran-uthmani`,
    );

    if (!response.ok) {
      throw new Error("Somthing Went Wrong");
    }

    const { data } = await response.json();

    ayah.textContent = `﴿ ${data.text} ﴾ (${data.numberInSurah})`;
    surah.textContent = `${data.surah.name} | الآية ${data.numberInSurah}`;
  } catch (error) {
    ayah.textContent = "تعذر جلب الآية، حاول مرة أخرى.";
    surah.textContent = "";
    console.log(error);
  } finally {
    btn.disabled = false;
    loading.classList.add("hidden");
    ayah.classList.remove("hidden");
    surah.classList.remove("hidden");
  }
}

getAyah();

btn.addEventListener("click", getAyah);
