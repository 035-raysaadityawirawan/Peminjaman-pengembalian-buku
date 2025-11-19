// import express from "express";

// const app = express();
// app.use(express.json());

// let dataDummy = [
//     {id: 1, nama: "Rasya Ganteng"},
//     {id: 2, nama: "Rasya Ajah"},
//     {id: 3, nama: "Bisa Ajah"}
// ];

// app.get("/users/:id", (req, res) => {
//     const { id } = req.params;
//     const userID = dataDummy.find((item) =>item.id == id);
//     console.log(userID);
//     res.status(200).json({ msg: "succes", data: userID});
// });

// const bookData = [
//     {bookID: 1, available: true, lesson: "Rahasia Negara!"},
//     {bookID: 2, available: false, lesson: "Musnahkan Rajan!"},
//     {bookId: 3, available: true, lesson: "Bebahaya!"}
// ]

// const userWithAvailability = userData.map((user) => {
//     const hasBook = bookData.some((book) => book.bookID === user.id);
//     return{...user, available: hasbook};
// }); 

// console.log(userWithAvailability);

// app.get("/user/:id", (req, res) => {
//     const { id } = req.params;
//     const user = userData.find((item) => item.id == id);
//     if (!user) return res.status(404).json({ msg: "user not found"});

//     const book = bookData.find((item) => item.bookId == id);

//     return res.status(200).json({
//         msg: "succes",
//         data: {
//             ...user,
//             hasBook: Boolean(book),
//             hasBookAvailable: book ? book.available : false,
//             book: book ? { lesson: book.lesson, available: book.available } : null
//         }
//     });
// })


import express from "express";

const app = express();
app.use(express.json());

const userData = [
    {id: 1, nama: "Sejarah"},
    {id: 2, nama: "Matematika"},
    {id: 3, nama: "Kimia"},
];

const bookData = [
    {bookId: 1, available: true, lesson: "Rahasia Negara!"},
    {bookId: 2, available: false, lesson: "Darurat!"},
    {bookId: 3, available: true, lesson: "Laporan"}
];

const userWithAvailability = userData.map((user) => {
    const book = bookData.find((b) => b.bookId === user.id);
    return {
        ...user,
        hasBook: Boolean(book),                 // ada buku yang terdaftar untuk user
        hasBookAvailable: book ? book.available : false, // buku tersedia atau tidak
        book: book ? { lesson: book.lesson, available: book.available } : null
    };
});

console.log(userWithAvailability);

app.get("/user", (req, res) => {
    return res.status(200).json({ msg: "Buku Tidak Tersedia!", data: userWithAvailability });
});

app.post("/user", (req, res) => {
    return res.status(200).json({ msg: "Buku Tersedia!", data: userWithAvailability });
});

app.delete("/user", (req, res) => {
    return res.status(200).json({ msg: "Buku Berhasil Di Hapus!", data: userWithAvailability });
});

app.put("/user", (req, res) => {
    return res.status(200).json({ msg: "Buku Sedang Di Pinjam!", data: userWithAvailability });
});


app.get("/user/:id", (req, res) => {
    const { id } = req.params;
    const user = userData.find((item) => item.id == id);
    if (!user) return res.status(404).json({ msg: "user not found" });

    const book = bookData.find((item) => item.bookId == id);

    return res.status(200).json({
        msg: "success",
        data: {
            ...user,
            hasBook: Boolean(book),
            hasBookAvailable: book ? book.available : false,
            book: book ? { lesson: book.lesson, available: book.available } : null
        }
    });
});

app.listen(5500, () => console.log("Server running on port: http://localhost:5500"));


