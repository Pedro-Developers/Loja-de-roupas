import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { OAuth2Client } from 'google-auth-library'

dotenv.config()

const app = express()
const port = Number(process.env.API_PORT || 3001)
const googleClientId = process.env.GOOGLE_CLIENT_ID || '177840961584-bfddjg2l8lugdgpafbmrdcb35blamqh2.apps.googleusercontent.com'
const allowedOrigin = process.env.CLIENT_ORIGIN || 'http://127.0.0.1:5173'
const googleClient = new OAuth2Client(googleClientId)

app.use(cors({ origin: allowedOrigin }))
app.use(express.json())

app.post('/api/auth/google', async (request, response) => {
  const credential = request.body?.credential
  if (typeof credential !== 'string' || !credential) {
    response.status(400).json({ error: 'Credencial do Google não informada.' })
    return
  }

  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: googleClientId,
    })
    const payload = ticket.getPayload()
    if (!payload?.email || payload.email_verified !== true) {
      response.status(401).json({ error: 'A conta do Google não possui um e-mail verificado.' })
      return
    }

    response.json({
      user: {
        name: payload.name || payload.email.split('@')[0],
        email: payload.email,
      },
    })
  } catch (error) {
    console.error('Falha ao validar o token do Google.', error)
    response.status(401).json({ error: 'Credencial do Google inválida ou expirada.' })
  }
})

app.listen(port, '127.0.0.1', () => {
  console.log(`API de autenticação disponível em http://127.0.0.1:${port}`)
})
