import { NextRequest, NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import path from 'path'

export async function GET(request: NextRequest) {
  try {
    // Chemin vers le fichier PDF
    const filePath = path.join(process.cwd(), 'download', 'guide_deploiement_hostinger.pdf')

    // Lire le fichier
    const fileBuffer = await readFile(filePath)

    // Créer la réponse avec les headers appropriés pour le téléchargement
    const response = new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="guide_deploiement_hostinger.pdf"',
        'Content-Length': fileBuffer.length.toString(),
      },
    })

    return response
  } catch (error) {
    console.error('Erreur lors de la lecture du fichier:', error)
    return NextResponse.json(
      { error: 'Fichier non trouvé' },
      { status: 404 }
    )
  }
}
