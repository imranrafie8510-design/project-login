import React, { useState } from "react";

function Log() {
  const [cv, setCv] = useState(null);
  const [letter, setLetter] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleFile = (e, setter) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowed = /\.(pdf|doc|docx)$/i;

    if (!allowed.test(file.name)) {
      alert("Only PDF or Word files are allowed!");
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("Maximum file size is 10 MB!");
      e.target.value = "";
      return;
    }

    setter(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="min-vh-100 bg-body-tertiary">
      {/* Navbar */}

      <nav className="navbar navbar-expand-lg navbar-dark bg-success-subtle bg-opacity-25">
        <div className="container-fluid px-4 py-2">
          <a
            href="#"
            className="navbar-brand d-flex align-items-center gap-3 text-dark fw-bold fs-3"
          >
            <div className="bg-success text-white rounded-3 px-3 py-2">A</div>
            Acme Corp.
          </a>

          <button
            className="navbar-toggler bg-dark"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav ms-auto text-center">
              <li className="nav-item">
                <a href="#" className="nav-link text-dark">
                  Accueil
                </a>
              </li>

              <li className="nav-item">
                <a href="#" className="nav-link text-dark">
                  Nos offres
                </a>
              </li>

              <li className="nav-item">
                <a href="#" className="nav-link text-dark">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main */}

      <main className="container py-4">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8 col-xl-7">
            <div className="card border rounded-4 shadow-sm">
              <div className="card-body p-3 p-md-5">
                <h1 className="display-5 fw-bold mb-2">Postuler</h1>

                <p className="fs-4 text-secondary mb-4">
                  Choisissez une offre, ou envoyez-nous une candidature
                  spontanée.
                </p>

                <form onSubmit={handleSubmit}>
                  {/* Position */}

                  <div className="mb-4">
                    <label className="form-label fw-semibold fs-5">
                      Poste visé
                    </label>

                    <select className="form-select form-select-lg" required>
                      <option value="">Candidature spontanée</option>

                      <option>Développeur Web</option>
                      <option>Designer UI/UX</option>
                      <option>Marketing Digital</option>
                      <option>Développeur Frontend</option>
                    </select>
                  </div>

                  {/* First Name */}

                  <div className="mb-4">
                    <label className="form-label fw-semibold fs-5">
                      Prénom
                    </label>

                    <input
                      type="text"
                      className="form-control form-control-lg"
                      required
                    />
                  </div>

                  {/* Last Name */}

                  <div className="mb-4">
                    <label className="form-label fw-semibold fs-5">Nom</label>

                    <input
                      type="text"
                      className="form-control form-control-lg"
                      required
                    />
                  </div>

                  {/* Email */}

                  <div className="mb-4">
                    <label className="form-label fw-semibold fs-5">Email</label>

                    <input
                      type="email"
                      className="form-control form-control-lg"
                      required
                    />
                  </div>

                  {/* Phone */}

                  <div className="mb-4">
                    <label className="form-label fw-semibold fs-5">
                      Téléphone
                      <span className="text-secondary fw-normal ms-2 fs-6">
                        facultatif
                      </span>
                    </label>

                    <input
                      type="tel"
                      className="form-control form-control-lg"
                      placeholder="ex. 06 12 34 56 78"
                    />
                  </div>

                  {/* CV */}

                  <div className="mb-4">
                    <label className="form-label fw-semibold fs-5">CV</label>

                    <label
                      htmlFor="cv"
                      className="border border-2 border-secondary border-opacity-25 border-dashed rounded-4 bg-light w-100 p-4 text-center d-block"
                      role="button"
                    >
                      <div className="fs-1 mb-2">↑</div>

                      <div className="fs-5">
                        <span className="text-success fw-bold">
                          Choisir un fichier
                        </span>

                        <span className="text-secondary">
                          {" "}
                          ou le glisser ici
                        </span>
                      </div>

                      <p className="text-secondary fs-5 mt-2 mb-0">
                        PDF ou Word, 10 Mo maximum
                      </p>

                      {cv && (
                        <p className="text-success mt-3 mb-0">{cv.name}</p>
                      )}
                    </label>

                    <input
                      id="cv"
                      type="file"
                      className="d-none"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => handleFile(e, setCv)}
                      required
                    />
                  </div>

                  {/* Motivation Letter */}

                  <div className="mb-4">
                    <label className="form-label fw-semibold fs-5">
                      Lettre de motivation
                      <span className="text-secondary fw-normal ms-2 fs-6">
                        facultatif
                      </span>
                    </label>

                    <label
                      htmlFor="letter"
                      className="btn btn-outline-secondary btn-lg"
                    >
                      📎 Joindre un fichier
                    </label>

                    <input
                      id="letter"
                      type="file"
                      className="d-none"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => handleFile(e, setLetter)}
                    />

                    {letter && (
                      <p className="text-success mt-2">{letter.name}</p>
                    )}
                  </div>

                  {/* Message */}

                  <div className="mb-4">
                    <label className="form-label fw-semibold fs-5">
                      Message
                      <span className="text-secondary fw-normal ms-2 fs-6">
                        facultatif
                      </span>
                    </label>

                    <textarea
                      className="form-control form-control-lg"
                      rows="5"
                      placeholder="Quelques mots sur vous ou vos disponibilités"
                    ></textarea>
                  </div>

                  {/* Checkbox */}

                  <div className="form-check mb-4">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="privacy"
                      required
                    />

                    <label className="form-check-label fs-5" htmlFor="privacy">
                      J'accepte que Acme corp. traite mes données pour étudier
                      ma candidature.
                    </label>
                  </div>

                  {/* Submit Button */}

                  <button
                    type="submit"
                    className="btn btn-success btn-lg w-100 py-3 fw-bold rounded-3"
                  >
                    Envoyer ma candidature
                  </button>

                  {/* Success */}

                  {success && (
                    <div className="alert alert-success mt-4">
                      Votre candidature a été préparée avec succès !
                    </div>
                  )}

                  {/* Privacy */}

                  <p className="text-secondary fs-6 mt-4 lh-lg">
                    Vos données sont destinées à Acme corp. pour le recrutement
                    et conservées 24 mois au plus. Vous pouvez y accéder, les
                    corriger ou les faire supprimer en écrivant à
                    contact@plugply.com.
                  </p>

                  {/* Security */}

                  <div className="text-secondary fs-6 mt-4">
                    🔒 Envoi sécurisé par Plugply, en France
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Log;
