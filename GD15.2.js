function kirimDataServer(npm, kelas, isSuccess) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isSuccess) {
                resolve(`[Kelas ${kelas} - NPM ${npm}] Data berhasil dikirim ke server!`);
            } else {
                reject(new Error("Koneksi jaringan terputus!"));
            }
        }, 500);
    });
}

async function prosesSinkronisasi(npm, kelas, isSuccess) {
    try {
        const hasil = await kirimDataServer(npm, kelas, isSuccess);
        console.log(hasil);
    } catch (error) {
        console.log(`[Kelas ${kelas} - NPM ${npm}] Log Developer: ` + error.message);
        throw error;
    } finally {
        console.log(`[Kelas ${kelas} - NPM ${npm}] [FINALLY] Menutup koneksi soket dan merilis memori...`);
    }
}

async function jalankanAplikasi() {
    try {
        await prosesSinkronisasi("3300", "B", false);
    } catch (error) {
        console.log(`[Kelas B - NPM 3300] Global Handler menangkap re-throw: ` + error.message);
    }
    await prosesSinkronisasi("3300", "B", true);
}

jalankanAplikasi();