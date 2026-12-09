// ===== CONFIGURE AQUI =====
export const PIX_CONFIG = {
    chave: 'tenrikyoseinenkaibr@gmail.com',
    nome: 'Rafael Massatoshi Ukei',
    cidade: 'São Paulo',
};
// ==========================

const limpar = (txt: string, max: number) =>
    txt
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^A-Za-z0-9 ]/g, '')
        .toUpperCase()
        .slice(0, max);

const campo = (id: string, valor: string) =>
    id + String(valor.length).padStart(2, '0') + valor;

function crc16(payload: string): string {
    let crc = 0xffff;
    for (let i = 0; i < payload.length; i++) {
        crc ^= payload.charCodeAt(i) << 8;
        for (let j = 0; j < 8; j++) {
            crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
            crc &= 0xffff;
        }
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function gerarPayloadPix(valor: number): string {
    const conta = campo('00', 'br.gov.bcb.pix') + campo('01', PIX_CONFIG.chave);

    const semCrc =
        campo('00', '01') +
        campo('01', '11') + // QR estático reutilizável
        campo('26', conta) +
        campo('52', '0000') +
        campo('53', '986') + // BRL
        campo('54', valor.toFixed(2)) +
        campo('58', 'BR') +
        campo('59', limpar(PIX_CONFIG.nome, 25)) +
        campo('60', limpar(PIX_CONFIG.cidade, 15)) +
        campo('62', campo('05', '***')) +
        '6304';

    return semCrc + crc16(semCrc);
}