import React, { useMemo, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { gerarPayloadPix } from '../utils/pix';

export const PixQrCode: React.FC<{ valor: number }> = ({ valor }) => {
    const [copiado, setCopiado] = useState(false);
    const payload = useMemo(() => gerarPayloadPix(valor), [valor]);

    const copiar = async () => {
        try {
            await navigator.clipboard.writeText(payload);
            setCopiado(true);
            setTimeout(() => setCopiado(false), 1800);
        } catch {
            window.prompt('Copie o código PIX:', payload);
        }
    };

    return (
        <div className="pix-box">
            <div className="pix-qr">
                <QRCodeSVG value={payload} size={208} level="M" marginSize={1} />
            </div>
            <div className="pix-info">
                <span className="pix-label">Valor a pagar</span>
                <strong className="pix-valor">R$ {valor.toFixed(2)}</strong>
                <p className="pix-hint">O cliente abre o app do banco, escolhe <b>Pagar com QR Code</b> e o valor já vem preenchido.</p>
                <button type="button" className="btn-secondary pix-copy" onClick={copiar}>
                    {copiado ? '✓ Código copiado' : 'Copiar PIX copia e cola'}
                </button>
            </div>
        </div>
    );
};