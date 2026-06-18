export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, error: "Method Not Allowed" });
    }

    // Securely hidden variables extracted at runtime
    const token = process.env.8852827750:AAGe5kt937mGqJuEbILdVbUmZPWnemrjSZA;
    const chatId = process.env.8852827750;
    const { message } = req.body;

    if (!token || !chatId) {
        return res.status(500).json({ success: false, error: "Secret environment keys are missing on the host platform." });
    }

    try {
        const telegramEndpoint = `https://api.telegram.org/bot${token}/sendMessage`;
        const telegramResponse = await fetch(telegramEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: chatId,
                text: message,
                parse_mode: 'Markdown',
                disable_web_page_preview: true
            })
        });

        const responseData = await telegramResponse.json();
        if (responseData.ok) {
            return res.status(200).json({ success: true });
        } else {
            return res.status(400).json({ success: false, error: responseData.description });
        }
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message });
    }
                      }
  
