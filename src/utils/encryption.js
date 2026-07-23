/* ========================================
   MÓDULO DE ENCRIPTACIÓN PARA CORREO
   ======================================== */
/* encryption.js
   Descripción: Implementa un cifrado César simple (desplazamiento de +3 caracteres)
   para ofuscar la dirección de correo electrónico en el código fuente.
   Esto evita que bots de spam extraigan el email directamente del HTML/JS.
   
   NOTA: Este es un método de ofuscación básico. Para producción,
   se recomienda usar un servicio backend con autenticación. */

/**
 * Encripta una cadena de texto usando cifrado César con desplazamiento +3.
 * @param {string} email - La dirección de correo a encriptar
 * @returns {string} - El texto encriptado
 */
function encryptEmail(email) {
  let encrypted = '';
  for (let i = 0; i < email.length; i++) {
    encrypted += String.fromCharCode(email.charCodeAt(i) + 3);
  }
  return encrypted;
}

/**
 * Desencripta una cadena previamente encriptada con encryptEmail.
 * @param {string} encryptedEmail - El texto encriptado
 * @returns {string} - La dirección de correo original
 */
function decryptEmail(encryptedEmail) {
  let decrypted = '';
  for (let i = 0; i < encryptedEmail.length; i++) {
    decrypted += String.fromCharCode(encryptedEmail.charCodeAt(i) - 3);
  }
  return decrypted;
}

export { encryptEmail, decryptEmail };
