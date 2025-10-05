import { useState, useEffect } from "react";
import Header from "../layouts/Header.jsx";
import Footer from "../layouts/Footer.jsx";
import useProducts from "../../hooks/useProducts.js";

const placeholderThumbnail = "https://picsum.photos/600/400";
const placeholderAvatar = "https://picsum.photos/200/200";

const defaultProduct = {
  id: "template-1",
  name: "Big 4 Auditor Financial Analyst",
  description:
    "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik.",
  instructorName: "Jenna Ortega",
  instructorTitle: "Senior Accountant di Gojek",
  thumbnail: placeholderThumbnail,
  instructorAvatar: placeholderAvatar,
  price: "300K",
};

export default function AdminDashboard() {
  const { products, loading, add, edit, remove } = useProducts();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [instructorName, setInstructorName] = useState("");
  const [instructorTitle, setInstructorTitle] = useState("");
  const [thumbnailImage, setThumbnailImage] = useState("");
  const [instructorAvatar, setInstructorAvatar] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const productToEdit = products.find((p) => p.id === editId);
    if (productToEdit) {
      setName(productToEdit.name);
      setPrice(productToEdit.price);
      setInstructorName(productToEdit.instructorName || "");
      setInstructorTitle(productToEdit.instructorTitle || "");
      setThumbnailImage(productToEdit.thumbnail || "");
      setInstructorAvatar(productToEdit.instructorAvatar || "");
      setDescription(productToEdit.description || "");
    } else {
      resetForm();
    }
  }, [editId, products]);

  const resetForm = () => {
    setName("");
    setPrice("");
    setInstructorName("");
    setInstructorTitle("");
    setThumbnailImage("");
    setInstructorAvatar("");
    setDescription("");
    setEditId(null);
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setThumbnailImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setInstructorAvatar(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) return;

    const productData = {
      name,
      price,
      instructorName,
      instructorTitle,
      thumbnail: thumbnailImage || placeholderThumbnail,
      instructorAvatar: instructorAvatar || placeholderAvatar,
      description,
    };

    try {
      if (editId) {
        await edit(editId, productData);
      } else {
        await add(productData);
      }
      resetForm();
    } catch (err) {
      console.error("Gagal menyimpan produk:", err);
    }
  };

  const handleEdit = (product) => setEditId(product.id);
  const handleDelete = (id) => remove(id);

  const displayProducts = products.length > 0 ? products : [defaultProduct];

  return (
    <div className="body">
      <Header type="home" />
      <main className="main-content">
        <div className="admin-page-container">
          <div className="admin-content-wrapper">
            <div className="admin-header">
              <h1 className="admin-title">Manajemen Produk</h1>
              <p className="admin-subtitle">
                Tambah, edit, atau hapus produk dari daftar Anda.
              </p>
            </div>

            <div className="product-form-card">
              <h2 className="product-form-title">
                {editId ? "Edit Produk" : "Tambah Produk Baru"}
              </h2>

              <form onSubmit={handleSubmit} className="product-form">
                <div className="form-group">
                  <label className="form-label">Nama Produk</label>
                  <input
                    type="text"
                    placeholder="Contoh: REACT JS"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Deskripsi Produk</label>
                  <textarea
                    placeholder="Contoh: Mulai transformasi digital Anda..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="form-input"
                    rows="3"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Nama Instruktur</label>
                  <input
                    type="text"
                    placeholder="Contoh: Dewi Ghoiriyah"
                    value={instructorName}
                    onChange={(e) => setInstructorName(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Gelar Instruktur</label>
                  <input
                    type="text"
                    placeholder="Contoh: Senior Developer di Google"
                    value={instructorTitle}
                    onChange={(e) => setInstructorTitle(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Unggah Gambar Thumbnail</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleThumbnailChange}
                    className="form-input"
                  />
                  {thumbnailImage && (
                    <img
                      src={thumbnailImage}
                      alt="Thumbnail Preview"
                      className="image-preview"
                    />
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Unggah Avatar Instruktur</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="form-input"
                  />
                  {instructorAvatar && (
                    <img
                      src={instructorAvatar}
                      alt="Avatar Preview"
                      className="image-preview"
                    />
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Harga (Rp)</label>
                  <input
                    type="text"
                    placeholder="Contoh: 300K"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-submit-button">
                  <button type="submit" className="button button-primary">
                    {editId ? "Simpan Perubahan" : "Tambah Produk"}
                  </button>
                </div>
              </form>
            </div>

            {loading ? (
              <p style={{ textAlign: "center" }}>Memuat data...</p>
            ) : (
              <div className="product-list-grid">
                {displayProducts.map((product) => (
                  <div key={product.id} className="product-card">
                    <img
                      src={product.thumbnail || placeholderThumbnail}
                      alt={product.name}
                      className="product-image"
                    />
                    <div className="product-info">
                      <h3 className="product-name">{product.name}</h3>
                      <p className="product-price">Rp {product.price}</p>
                      <p className="product-desc">{product.description}</p>
                      <div className="instructor-info">
                        <img
                          src={product.instructorAvatar || placeholderAvatar}
                          alt={product.instructorName}
                          className="avatar"
                        />
                        <div>
                          <p className="instructor-name">{product.instructorName}</p>
                          <p className="instructor-title">{product.instructorTitle}</p>
                        </div>
                      </div>
                    </div>
                    <div className="product-actions">
                      <button
                        onClick={() => handleEdit(product)}
                        className="button-action button-edit"
                      >
                        ✏ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="button-action button-delete"
                      >
                        🗑 Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}