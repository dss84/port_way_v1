// backend/server.js

// 1. Carrega as variáveis de ambiente do arquivo .env
require("dotenv").config();

// 2. Importa os módulos necessários
const express = require("express"); // Framework para criar o servidor web
const multer = require("multer"); // Para lidar com upload de arquivos
const nodemailer = require("nodemailer"); // Para enviar e-mails
const cors = require("cors"); // Para permitir requisições do frontend
const fs = require("fs"); // Para manipular arquivos no sistema (ex: remover temporários)
const path = require("path");

const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// 3. Inicializa o aplicativo Express
const app = express();
const port = process.env.PORT || 3000; // Define a porta do servidor, pega do .env ou usa 3000 por padrão

// 4. Configuração do CORS
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",").map((origin) => origin.trim())
  : ["http://localhost:5173"];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["POST", "OPTIONS"],
    credentials: true,
  })
);

// 5. Configuração do Multer para upload de arquivos
const upload = multer({
  dest: uploadsDir, // Pasta temporária para armazenar o currículo
  limits: {
    fileSize: 5 * 1024 * 1024, // Limite de 5MB para o arquivo
  },
  fileFilter: (req, file, cb) => {
    // Aceita apenas arquivos PDF
    const allowedMimes = ["application/pdf"];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true); // Aceita o arquivo
    } else {
      cb(new Error("Tipo de arquivo inválido. Apenas PDF é permitido."), false); // Rejeita o arquivo
    }
  },
});

// 6. Configuração do Nodemailer para Zoho Mail
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT, 10),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false, // Pode ser necessário para alguns servidores SMTP locais ou com certificados self-signed
  },
});

// 8. Endpoint da API para receber o formulário 'Trabalhe Conosco'
app.post("/api/trabalhe-conosco", upload.single("resume"), async (req, res) => {
  let filePath = null;
  let attachments = [];

  try {
    const { name, email, phone, message } = req.body;
    const resumeFile = req.file;

    // Validação de dados do formulário (server-side)
    if (
      !name ||
      name.trim().length < 2 ||
      !email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      if (resumeFile && fs.existsSync(resumeFile.path)) {
        fs.unlinkSync(resumeFile.path);
      }
      return res
        .status(400)
        .json({ message: "Por favor, preencha nome e um e-mail válido." });
    }

    // Processamento do arquivo: prepara para anexar ao e-mail
    if (resumeFile) {
      filePath = resumeFile.path;
      attachments.push({
        filename: resumeFile.originalname,
        path: filePath,
        contentType: resumeFile.mimetype,
      });
    }

    // Envio do e-mail usando Nodemailer
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.RECEIVER_EMAIL,
      subject: `Nova Candidatura - Trabalhe Conosco: ${name}`,
      html: `
        <h3>Detalhes da Candidatura:</h3>
        <p><strong>Nome:</strong> ${name}</p>
        <p><strong>E-mail:</strong> ${email}</p>
        <p><strong>Telefone:</strong> ${phone || "Não informado"}</p>
        <p><strong>Mensagem:</strong> ${message || "Nenhuma mensagem"}</p>
        ${
          resumeFile
            ? `<p><strong>Currículo:</strong> Arquivo anexado ao e-mail (nome original: ${resumeFile.originalname})</p>`
            : "<p><strong>Currículo:</strong> Não enviado.</p>"
        }
      `,
      attachments,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: "Candidatura enviada com sucesso!" });
  } catch (error) {
    console.error("Erro geral ao processar candidatura:", error);
    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        message:
          "O arquivo anexado é muito grande. O tamanho máximo permitido é 5MB.",
      });
    }
    if (error.message.includes("Tipo de arquivo inválido")) {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({
      message: "Erro interno do servidor ao processar a candidatura.",
    });
  } finally {
    if (filePath && fs.existsSync(filePath)) {
      fs.unlink(filePath, (err) => {
        if (err) console.error("Erro ao remover arquivo temporário:", err);
        else console.log(`Arquivo temporário ${filePath} removido.`);
      });
    }
  }
});

// Inicia o servidor
app.listen(port, () => {
  console.log(`Servidor backend rodando em http://localhost:${port}`);
});
