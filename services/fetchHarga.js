const axios = require("axios");
const cheerio = require("cheerio");

const API_KEY_BADAN_PANGAN =
  "zHWbt7U2qvPoUDkiUgvnOqYrtj3zClR7unnH2G4apE7HcMV4QyNC6BSD0yV3uvSHqS91TxwE8aMDTiCznmGceEX3zQmO1Xwq7TJblotIt2CpwvK6YjRKDJwcgMJwav9p4RshM3nfuFyurSQQv9BhueMJ0HJ778oD";

async function getHargaEmas() {
  try {
    const response = await axios.get("https://harga-emas.org/1-gram", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Accept-Language": "id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7",
      },
      timeout: 15000,
    });

    const $ = cheerio.load(response.data);
    let hargaEmas = null;

    const elements = $('[class^="OneGramGoldTable_unitDetails__"]');
    elements.each((i, el) => {
      const text = $(el).text();
      const match = text.match(/Rp\s*([\d,.]+)/);
      if (match && !hargaEmas) {
        const priceStr = match[1].replace(/\./g, "").replace(/,/g, "");
        const price = parseFloat(priceStr);
        if (price > 500000) {
          hargaEmas = price;
        }
      }
    });

    if (!hargaEmas || hargaEmas < 500000) {
      return {
        perGram: null,
        perKg: null,
        satuans: {
          perGram: null,
          perKg: null,
          perTon: null,
        },
        sumber: "fallback",
        terakhirUpdate: new Date().toISOString(),
        error: "Tidak dapat mengambil data dari harga-emas.org",
      };
    }

    return {
      perGram: Math.round(hargaEmas),
      perKg: Math.round(hargaEmas * 1000),
      satuans: {
        perGram: Math.round(hargaEmas),
        perKg: Math.round(hargaEmas * 1000),
        perTon: Math.round(hargaEmas * 1000000),
      },
      sumber: "harga-emas.org",
      terakhirUpdate: new Date().toISOString(),
    };
  } catch (error) {
    return {
      perGram: null,
      perKg: null,
      satuans: {
        perGram: null,
        perKg: null,
        perTon: null,
      },
      sumber: "fallback",
      terakhirUpdate: new Date().toISOString(),
      error: error.message,
    };
  }
}

async function getHargaPerak() {
  try {
    const response = await axios.get("https://harga-emas.org/perak", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Accept-Language": "id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7",
      },
      timeout: 15000,
    });

    const $ = cheerio.load(response.data);
    let hargaPerak = null;

    const elements = $('[class^="OneGramParekTable_unitDetails__"]');
    elements.each((i, el) => {
      const text = $(el).text();
      const match = text.match(/Rp\s*([\d,.]+)/);
      if (match && !hargaPerak) {
        const priceStr = match[1].replace(/\./g, "").replace(/,/g, "");
        const price = parseFloat(priceStr);
        if (price > 1000) {
          hargaPerak = price;
        }
      }
    });

    if (!hargaPerak || hargaPerak < 1000) {
      return {
        perGram: null,
        perKg: null,
        satuans: {
          perGram: null,
          perKg: null,
          perTon: null,
        },
        sumber: "fallback",
        terakhirUpdate: new Date().toISOString(),
        error: "Tidak dapat mengambil data dari harga-emas.org",
      };
    }

    return {
      perGram: Math.round(hargaPerak),
      perKg: Math.round(hargaPerak * 1000),
      satuans: {
        perGram: Math.round(hargaPerak),
        perKg: Math.round(hargaPerak * 1000),
        perTon: Math.round(hargaPerak * 1000000),
      },
      sumber: "harga-emas.org",
      terakhirUpdate: new Date().toISOString(),
    };
  } catch (error) {
    return {
      perGram: null,
      perKg: null,
      satuans: {
        perGram: null,
        perKg: null,
        perTon: null,
      },
      sumber: "fallback",
      terakhirUpdate: new Date().toISOString(),
      error: error.message,
    };
  }
}

async function getHargaBeras() {
  try {
    const response = await axios.get(
      "https://api-panelhargav2.badanpangan.go.id/api/front/harga-pangan-informasi",
      {
        params: {
          province_id: "",
          city_id: "",
          level_harga_id: 3,
        },
        headers: {
          Accept: "application/json",
          "Accept-Language": "id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7,ms;q=0.6",
          Origin: "https://panelharga.badanpangan.go.id",
          Referer: "https://panelharga.badanpangan.go.id/",
          "Sec-Fetch-Dest": "empty",
          "Sec-Fetch-Mode": "cors",
          "Sec-Fetch-Site": "same-site",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36",
          "sec-ch-ua":
            '"Not(A:Brand";v="8", "Chromium";v="144", "Google Chrome";v="144"',
          "sec-ch-ua-mobile": "?0",
          "sec-ch-ua-platform": '"Windows"',
          "x-api-key": API_KEY_BADAN_PANGAN,
        },
        timeout: 15000,
      },
    );

    if (!response.data || response.data.status !== "success") {
      return {
        daftarBeras: [],
        sumber: "fallback",
        terakhirUpdate: new Date().toISOString(),
        error: "API tidak mengembalikan data",
      };
    }

    const semuaData = response.data.data;
    const berasIds = [27, 28, 109, 165, 166];
    const daftarBeras = semuaData
      .filter((item) => berasIds.includes(item.id))
      .map((item) => ({
        id: item.id,
        name: item.name,
        today: item.today,
        yesterday: item.yesterday,
        yesterday_date: item.yesterday_date,
        gap: item.gap,
        gap_percentage: item.gap_percentage,
        gap_change: item.gap_change,
        gap_color: item.gap_color,
        satuan: item.satuan,
      }));

    const berasUtama = daftarBeras.find((b) => b.id === 28) || daftarBeras[0];
    const hargaBeras = berasUtama ? berasUtama.today : null;

    return {
      daftarBeras: daftarBeras,
      perKg: hargaBeras,
      perTon: hargaBeras ? hargaBeras * 1000 : null,
      satuans: {
        perKg: hargaBeras,
        perTon: hargaBeras ? hargaBeras * 1000 : null,
        perKuintal: hargaBeras ? hargaBeras * 100 : null,
      },
      sumber: "api-panelhargav2.badanpangan.go.id",
      terakhirUpdate: new Date().toISOString(),
    };
  } catch (error) {
    return {
      daftarBeras: [],
      perKg: null,
      perTon: null,
      satuans: {
        perKg: null,
        perTon: null,
        perKuintal: null,
      },
      sumber: "fallback",
      terakhirUpdate: new Date().toISOString(),
      error: error.message,
    };
  }
}

async function getAllHarga() {
  const [emas, perak, beras] = await Promise.all([
    getHargaEmas(),
    getHargaPerak(),
    getHargaBeras(),
  ]);

  return {
    success: true,
    data: {
      emas: emas,
      perak: perak,
      beras: beras,
    },
    meta: {
      terakhirUpdate: new Date().toISOString(),
    },
  };
}

module.exports = {
  getHargaEmas,
  getHargaPerak,
  getHargaBeras,
  getAllHarga,
};
