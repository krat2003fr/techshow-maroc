#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Guide de déploiement TechShow sur Hostinger - PDF Generator
"""

from reportlab.lib.pagesizes import A4
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    PageBreak, Image, ListFlowable, ListItem
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm, inch
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import registerFontFamily
import os

# Register fonts
pdfmetrics.registerFont(TTFont('Times New Roman', '/usr/share/fonts/truetype/english/Times-New-Roman.ttf'))
pdfmetrics.registerFont(TTFont('Calibri', '/usr/share/fonts/truetype/english/calibri-regular.ttf'))
pdfmetrics.registerFont(TTFont('DejaVuSans', '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'))

# Register font families for bold support
registerFontFamily('Times New Roman', normal='Times New Roman', bold='Times New Roman')
registerFontFamily('Calibri', normal='Calibri', bold='Calibri')

# Output path
output_path = '/home/z/my-project/download/Guide_Deploiement_TechShow_Hostinger.pdf'

# Create document
doc = SimpleDocTemplate(
    output_path,
    pagesize=A4,
    rightMargin=2*cm,
    leftMargin=2*cm,
    topMargin=2*cm,
    bottomMargin=2*cm,
    title='Guide_Deploiement_TechShow_Hostinger',
    author='Z.ai',
    creator='Z.ai',
    subject='Guide complet de déploiement de l\'application TechShow sur Hostinger'
)

# Styles
styles = getSampleStyleSheet()

# Custom styles
cover_title_style = ParagraphStyle(
    name='CoverTitle',
    fontName='Times New Roman',
    fontSize=36,
    leading=44,
    alignment=TA_CENTER,
    textColor=colors.HexColor('#1F4E79'),
    spaceAfter=20
)

cover_subtitle_style = ParagraphStyle(
    name='CoverSubtitle',
    fontName='Times New Roman',
    fontSize=18,
    leading=24,
    alignment=TA_CENTER,
    textColor=colors.HexColor('#666666'),
    spaceAfter=40
)

h1_style = ParagraphStyle(
    name='Heading1Custom',
    fontName='Times New Roman',
    fontSize=22,
    leading=28,
    alignment=TA_LEFT,
    textColor=colors.HexColor('#1F4E79'),
    spaceBefore=20,
    spaceAfter=12
)

h2_style = ParagraphStyle(
    name='Heading2Custom',
    fontName='Times New Roman',
    fontSize=16,
    leading=22,
    alignment=TA_LEFT,
    textColor=colors.HexColor('#2E75B6'),
    spaceBefore=16,
    spaceAfter=8
)

h3_style = ParagraphStyle(
    name='Heading3Custom',
    fontName='Times New Roman',
    fontSize=13,
    leading=18,
    alignment=TA_LEFT,
    textColor=colors.HexColor('#404040'),
    spaceBefore=12,
    spaceAfter=6
)

body_style = ParagraphStyle(
    name='BodyStyle',
    fontName='Times New Roman',
    fontSize=11,
    leading=16,
    alignment=TA_JUSTIFY,
    textColor=colors.black,
    spaceBefore=4,
    spaceAfter=8
)

code_style = ParagraphStyle(
    name='CodeStyle',
    fontName='DejaVuSans',
    fontSize=9,
    leading=12,
    alignment=TA_LEFT,
    textColor=colors.HexColor('#2E2E2E'),
    backColor=colors.HexColor('#F5F5F5'),
    spaceBefore=8,
    spaceAfter=8,
    leftIndent=10,
    rightIndent=10
)

note_style = ParagraphStyle(
    name='NoteStyle',
    fontName='Times New Roman',
    fontSize=10,
    leading=14,
    alignment=TA_LEFT,
    textColor=colors.HexColor('#666666'),
    leftIndent=20,
    spaceBefore=6,
    spaceAfter=6
)

# Table styles
table_header_style = ParagraphStyle(
    name='TableHeader',
    fontName='Times New Roman',
    fontSize=11,
    textColor=colors.white,
    alignment=TA_CENTER
)

table_cell_style = ParagraphStyle(
    name='TableCell',
    fontName='Times New Roman',
    fontSize=10,
    textColor=colors.black,
    alignment=TA_LEFT
)

table_cell_center = ParagraphStyle(
    name='TableCellCenter',
    fontName='Times New Roman',
    fontSize=10,
    textColor=colors.black,
    alignment=TA_CENTER
)

# Build content
story = []

# ==================== COVER PAGE ====================
story.append(Spacer(1, 120))
story.append(Paragraph('<b>Guide de Déploiement</b>', cover_title_style))
story.append(Paragraph('TechShow sur Hostinger', cover_subtitle_style))
story.append(Spacer(1, 40))
story.append(Paragraph('Application de mise en relation', ParagraphStyle(
    name='CoverDesc',
    fontName='Times New Roman',
    fontSize=14,
    leading=20,
    alignment=TA_CENTER,
    textColor=colors.HexColor('#404040')
)))
story.append(Paragraph('Techniciens du Spectacle - Agences - Organisateurs', ParagraphStyle(
    name='CoverDesc2',
    fontName='Times New Roman',
    fontSize=12,
    leading=18,
    alignment=TA_CENTER,
    textColor=colors.HexColor('#666666'),
    spaceBefore=10
)))
story.append(Spacer(1, 80))
story.append(Paragraph('Version 1.0 - Mars 2025', ParagraphStyle(
    name='CoverDate',
    fontName='Times New Roman',
    fontSize=12,
    leading=16,
    alignment=TA_CENTER,
    textColor=colors.HexColor('#888888')
)))
story.append(PageBreak())

# ==================== TABLE OF CONTENTS ====================
story.append(Paragraph('<b>Table des Matières</b>', h1_style))
story.append(Spacer(1, 12))

toc_items = [
    ('1. Introduction', 'Présentation du projet et objectifs'),
    ('2. Prérequis', 'Ce dont vous avez besoin avant de commencer'),
    ('3. Option 1 : Déploiement VPS', 'Solution recommandée pour une application complète'),
    ('4. Option 2 : Hébergement Partagé', 'Solution alternative avec limitations'),
    ('5. Configuration de la Base de Données', 'Migration et configuration MySQL'),
    ('6. Configuration SSL', 'Sécurisation HTTPS'),
    ('7. Dépannage', 'Solutions aux problèmes courants'),
    ('8. Checklist de Déploiement', 'Récapitulatif des étapes'),
]

for title, desc in toc_items:
    story.append(Paragraph(f'<b>{title}</b> - {desc}', body_style))
    story.append(Spacer(1, 4))

story.append(PageBreak())

# ==================== 1. INTRODUCTION ====================
story.append(Paragraph('<b>1. Introduction</b>', h1_style))
story.append(Spacer(1, 12))

story.append(Paragraph(
    'Ce guide vous accompagne étape par étape dans le déploiement de l\'application <b>TechShow</b> sur '
    'l\'hébergeur Hostinger. TechShow est une plateforme de mise en relation entre les techniciens du spectacle '
    'et les acteurs de l\'industrie événementielle au Maroc (agences de production, prestataires, organisateurs de festivals).',
    body_style
))

story.append(Paragraph(
    'L\'application est développée avec <b>Next.js 15</b>, utilise <b>Prisma ORM</b> pour la gestion de base de données, '
    'et nécessite un environnement Node.js pour fonctionner. Ce guide propose deux options de déploiement '
    'selon votre type d\'hébergement Hostinger.',
    body_style
))

story.append(Spacer(1, 12))
story.append(Paragraph('<b>Pourquoi Hostinger ?</b>', h3_style))
story.append(Paragraph(
    'Hostinger est un hébergeur web populaire offrant des prix compétitifs et une infrastructure fiable. '
    'Pour une application Next.js complète avec base de données et API, le <b>VPS (Virtual Private Server)</b> '
    'est fortement recommandé car il offre un contrôle total sur l\'environnement serveur, '
    'permettant d\'installer Node.js, configurer Nginx, et gérer les processus avec PM2.',
    body_style
))

# ==================== 2. PRÉREQUIS ====================
story.append(Paragraph('<b>2. Prérequis</b>', h1_style))
story.append(Spacer(1, 12))

story.append(Paragraph('<b>2.1 Sur votre machine locale</b>', h2_style))

prerequis_data = [
    [Paragraph('<b>Outil</b>', table_header_style), Paragraph('<b>Version minimale</b>', table_header_style), Paragraph('<b>Commande de vérification</b>', table_header_style)],
    [Paragraph('Node.js', table_cell_style), Paragraph('18.x ou supérieur', table_cell_center), Paragraph('node --version', table_cell_style)],
    [Paragraph('npm ou bun', table_cell_style), Paragraph('npm 9.x / bun 1.x', table_cell_center), Paragraph('npm --version', table_cell_style)],
    [Paragraph('Git', table_cell_style), Paragraph('2.x', table_cell_center), Paragraph('git --version', table_cell_style)],
    [Paragraph('Client SSH', table_cell_style), Paragraph('Any', table_cell_center), Paragraph('ssh -V', table_cell_style)],
]

prerequis_table = Table(prerequis_data, colWidths=[4*cm, 4*cm, 6*cm])
prerequis_table.setStyle(TableStyle([
    ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#1F4E79')),
    ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
    ('BACKGROUND', (0, 1), (-1, -1), colors.white),
    ('GRID', (0, 0), (-1, -1), 0.5, colors.grey),
    ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ('LEFTPADDING', (0, 0), (-1, -1), 8),
    ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ('TOPPADDING', (0, 0), (-1, -1), 6),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
]))
story.append(prerequis_table)
story.append(Spacer(1, 18))

story.append(Paragraph('<b>2.2 Sur Hostinger</b>', h2_style))
story.append(Paragraph(
    'Pour un déploiement optimal, vous avez besoin d\'un <b>VPS Hostinger</b> (à partir de 4,99 EUR/mois). '
    'Les plans d\'hébergement partagé (Web Hosting) ne supportent pas nativement Node.js et ne permettent '
    'pas d\'exécuter l\'application avec toutes ses fonctionnalités (API routes, authentification serveur).',
    body_style
))

story.append(Paragraph('<b>2.3 Fichiers du projet</b>', h2_style))
story.append(Paragraph(
    'Assurez-vous d\'avoir accès aux fichiers sources de TechShow, soit via un dépôt Git, '
    'soit en tant qu\'archive compressée. Le projet doit inclure tous les fichiers nécessaires : '
    'package.json, dossier src/, prisma/schema.prisma, et les fichiers de configuration.',
    body_style
))

# ==================== 3. OPTION 1 : VPS ====================
story.append(PageBreak())
story.append(Paragraph('<b>3. Option 1 : Déploiement sur VPS Hostinger (Recommandé)</b>', h1_style))
story.append(Spacer(1, 12))

story.append(Paragraph(
    'Le déploiement sur VPS offre une flexibilité totale et permet d\'exécuter l\'application '
    'dans son intégralité avec toutes les fonctionnalités de Next.js.',
    body_style
))

story.append(Paragraph('<b>3.1 Connexion au serveur VPS</b>', h2_style))
story.append(Paragraph(
    'Après avoir commandé votre VPS chez Hostinger, vous recevrez les identifiants de connexion SSH. '
    'Connectez-vous à votre serveur :',
    body_style
))

story.append(Paragraph('ssh root@votre-ip-serveur', code_style))
story.append(Paragraph(
    'Remplacez "votre-ip-serveur" par l\'adresse IP de votre VPS fournie dans le panel Hostinger.',
    note_style
))

story.append(Paragraph('<b>3.2 Installation de Node.js</b>', h2_style))
story.append(Paragraph(
    'Installez Node.js version 20 (LTS) sur votre serveur Ubuntu/Debian :',
    body_style
))

code_nodejs = '''curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node --version  # Vérifier l\'installation'''
story.append(Paragraph(code_nodejs.replace('\n', '<br/>'), code_style))

story.append(Paragraph('<b>3.3 Installation de PM2</b>', h2_style))
story.append(Paragraph(
    'PM2 est un gestionnaire de processus qui maintient votre application en vie et redémarre '
    'automatiquement en cas de crash :',
    body_style
))

story.append(Paragraph('sudo npm install -g pm2', code_style))

story.append(Paragraph('<b>3.4 Installation de Nginx</b>', h2_style))
story.append(Paragraph(
    'Nginx servira de reverse proxy pour diriger le trafic vers votre application Next.js :',
    body_style
))

story.append(Paragraph('sudo apt update<br/>sudo apt install -y nginx', code_style))

story.append(Paragraph('<b>3.5 Transfert des fichiers du projet</b>', h2_style))
story.append(Paragraph(
    'Depuis votre machine locale, transférez les fichiers du projet vers le serveur. '
    'Plusieurs méthodes sont possibles :',
    body_style
))

story.append(Paragraph('<b>Méthode A : Via Git (recommandée)</b>', h3_style))
code_git = '''# Sur le serveur VPS
cd /var/www
git clone https://github.com/votre-repo/techshow.git
cd techshow'''
story.append(Paragraph(code_git.replace('\n', '<br/>'), code_style))

story.append(Paragraph('<b>Méthode B : Via SCP</b>', h3_style))
code_scp = '''# Depuis votre machine locale
scp -r /chemin/vers/techshow root@votre-ip-serveur:/var/www/'''
story.append(Paragraph(code_scp.replace('\n', '<br/>'), code_style))

story.append(Paragraph('<b>3.6 Installation des dépendances et build</b>', h2_style))
code_install = '''cd /var/www/techshow
npm install
npm run build'''
story.append(Paragraph(code_install.replace('\n', '<br/>'), code_style))

story.append(Paragraph(
    'La commande npm run build compile l\'application Next.js et génère les fichiers optimisés '
    'pour la production dans le dossier .next/.',
    note_style
))

story.append(PageBreak())
story.append(Paragraph('<b>3.7 Configuration de PM2</b>', h2_style))
story.append(Paragraph(
    'Créez un fichier de configuration PM2 pour gérer votre application :',
    body_style
))

code_ecosystem = '''# Créer ecosystem.config.js
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'techshow',
    script: 'npm',
    args: 'start',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
      DATABASE_URL: 'mysql://user:password@localhost:3306/techshow'
    }
  }]
}
EOF'''
story.append(Paragraph(code_ecosystem.replace('\n', '<br/>'), code_style))

story.append(Paragraph(
    'Démarrez l\'application avec PM2 :',
    body_style
))

code_pm2_start = '''pm2 start ecosystem.config.js
pm2 save
pm2 startup  # Pour démarrer automatiquement au reboot'''
story.append(Paragraph(code_pm2_start.replace('\n', '<br/>'), code_style))

story.append(Paragraph('<b>3.8 Configuration de Nginx</b>', h2_style))
story.append(Paragraph(
    'Créez la configuration Nginx pour votre domaine :',
    body_style
))

code_nginx = '''sudo nano /etc/nginx/sites-available/techshow

# Contenu du fichier :
server {
    listen 80;
    server_name votredomaine.com www.votredomaine.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}'''
story.append(Paragraph(code_nginx.replace('\n', '<br/>'), code_style))

code_nginx_enable = '''# Activer le site
sudo ln -s /etc/nginx/sites-available/techshow /etc/nginx/sites-enabled/
sudo nginx -t  # Tester la configuration
sudo systemctl restart nginx'''
story.append(Paragraph(code_nginx_enable.replace('\n', '<br/>'), code_style))

# ==================== 4. OPTION 2 : HÉBERGEMENT PARTAGÉ ====================
story.append(PageBreak())
story.append(Paragraph('<b>4. Option 2 : Hébergement Partagé Hostinger</b>', h1_style))
story.append(Spacer(1, 12))

story.append(Paragraph(
    'Cette option est adaptée si vous disposez d\'un plan d\'hébergement partagé Hostinger. '
    'Elle présente des limitations importantes car les API routes et l\'authentification serveur '
    'ne fonctionneront pas.',
    body_style
))

story.append(Paragraph('<b>4.1 Limitations de l\'hébergement partagé</b>', h2_style))

limitations_data = [
    [Paragraph('<b>Fonctionnalité</b>', table_header_style), Paragraph('<b>Support</b>', table_header_style), Paragraph('<b>Notes</b>', table_header_style)],
    [Paragraph('Pages statiques', table_cell_style), Paragraph('Oui', table_cell_center), Paragraph('Fonctionne parfaitement', table_cell_style)],
    [Paragraph('API Routes', table_cell_style), Paragraph('Non', table_cell_center), Paragraph('Node.js non disponible', table_cell_style)],
    [Paragraph('Authentification serveur', table_cell_style), Paragraph('Non', table_cell_center), Paragraph('Nécessite un backend', table_cell_style)],
    [Paragraph('Base de données', table_cell_style), Paragraph('MySQL seul', table_cell_center), Paragraph('Via phpMyAdmin', table_cell_style)],
    [Paragraph('Server Components', table_cell_style), Paragraph('Partiel', table_cell_center), Paragraph('Limité aux données statiques', table_cell_style)],
]

limitations_table = Table(limitations_data, colWidths=[5*cm, 3*cm, 6*cm])
limitations_table.setStyle(TableStyle([
    ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#1F4E79')),
    ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
    ('BACKGROUND', (0, 1), (-1, 1), colors.white),
    ('BACKGROUND', (0, 2), (-1, 2), colors.HexColor('#FFF3CD')),
    ('BACKGROUND', (0, 3), (-1, 3), colors.HexColor('#FFF3CD')),
    ('BACKGROUND', (0, 4), (-1, 4), colors.white),
    ('BACKGROUND', (0, 5), (-1, 5), colors.HexColor('#FFF3CD')),
    ('GRID', (0, 0), (-1, -1), 0.5, colors.grey),
    ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ('LEFTPADDING', (0, 0), (-1, -1), 8),
    ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ('TOPPADDING', (0, 0), (-1, -1), 6),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
]))
story.append(limitations_table)
story.append(Spacer(1, 18))

story.append(Paragraph('<b>4.2 Export statique</b>', h2_style))
story.append(Paragraph(
    'Modifiez next.config.ts pour activer l\'export statique :',
    body_style
))

code_static_config = '''// next.config.ts
const config = {
  output: 'export',
  // Désactiver les fonctionnalités non supportées
  images: {
    unoptimized: true
  }
}'''
story.append(Paragraph(code_static_config.replace('\n', '<br/>'), code_style))

story.append(Paragraph(
    'Générez les fichiers statiques :',
    body_style
))

story.append(Paragraph('npm run build<br/># Les fichiers sont générés dans le dossier out/', code_style))

story.append(Paragraph('<b>4.3 Upload via File Manager</b>', h2_style))
story.append(Paragraph(
    'Connectez-vous au panneau de contrôle Hostinger (hPanel), accédez au <b>File Manager</b>, '
    'et uploadez le contenu du dossier <b>out/</b> dans le répertoire <b>public_html/</b> de votre domaine.',
    body_style
))

# ==================== 5. BASE DE DONNÉES ====================
story.append(PageBreak())
story.append(Paragraph('<b>5. Configuration de la Base de Données</b>', h1_style))
story.append(Spacer(1, 12))

story.append(Paragraph('<b>5.1 Création de la base MySQL</b>', h2_style))
story.append(Paragraph(
    'Sur Hostinger VPS, installez MySQL Server :',
    body_style
))

code_mysql_install = '''sudo apt install -y mysql-server
sudo mysql_secure_installation
sudo mysql -u root -p'''
story.append(Paragraph(code_mysql_install.replace('\n', '<br/>'), code_style))

story.append(Paragraph(
    'Créez la base de données et l\'utilisateur :',
    body_style
))

code_mysql_create = '''CREATE DATABASE techshow CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'techshow'@'localhost' IDENTIFIED BY 'votre_mot_de_passe_securise';
GRANT ALL PRIVILEGES ON techshow.* TO 'techshow'@'localhost';
FLUSH PRIVILEGES;'''
story.append(Paragraph(code_mysql_create.replace('\n', '<br/>'), code_style))

story.append(Paragraph('<b>5.2 Modification du schéma Prisma</b>', h2_style))
story.append(Paragraph(
    'Modifiez le fichier prisma/schema.prisma pour utiliser MySQL au lieu de SQLite :',
    body_style
))

code_prisma = '''datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}'''
story.append(Paragraph(code_prisma.replace('\n', '<br/>'), code_style))

story.append(Paragraph('<b>5.3 Migration de la base</b>', h2_style))
story.append(Paragraph(
    'Appliquez les migrations pour créer les tables :',
    body_style
))

code_migrate = '''npx prisma migrate deploy
npx prisma db seed  # Si vous avez des données initiales'''
story.append(Paragraph(code_migrate.replace('\n', '<br/>'), code_style))

story.append(Paragraph('<b>5.4 Variables d\'environnement</b>', h2_style))
story.append(Paragraph(
    'Créez le fichier .env.production à la racine du projet :',
    body_style
))

code_env = '''DATABASE_URL="mysql://techshow:votre_mot_de_passe@localhost:3306/techshow"
NEXTAUTH_SECRET="votre_secret_tres_long_et_securise"
NEXTAUTH_URL="https://votredomaine.com"'''
story.append(Paragraph(code_env.replace('\n', '<br/>'), code_style))

# ==================== 6. SSL ====================
story.append(Paragraph('<b>6. Configuration SSL (HTTPS)</b>', h1_style))
story.append(Spacer(1, 12))

story.append(Paragraph(
    'La sécurité SSL est essentielle pour protéger les données de vos utilisateurs. '
    'Let\'s Encrypt fournit des certificats SSL gratuits.',
    body_style
))

story.append(Paragraph('<b>6.1 Installation de Certbot</b>', h2_style))

code_certbot = '''sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d votredomaine.com -d www.votredomaine.com'''
story.append(Paragraph(code_certbot.replace('\n', '<br/>'), code_style))

story.append(Paragraph('<b>6.2 Renouvellement automatique</b>', h2_style))
story.append(Paragraph(
    'Certbot configure automatiquement le renouvellement. Vérifiez avec :',
    body_style
))

story.append(Paragraph('sudo certbot renew --dry-run', code_style))

# ==================== 7. DÉPANNAGE ====================
story.append(PageBreak())
story.append(Paragraph('<b>7. Dépannage</b>', h1_style))
story.append(Spacer(1, 12))

story.append(Paragraph('<b>7.1 Problèmes courants et solutions</b>', h2_style))

problems_data = [
    [Paragraph('<b>Problème</b>', table_header_style), Paragraph('<b>Solution</b>', table_header_style)],
    [Paragraph('Application inaccessible (502 Bad Gateway)', table_cell_style), 
     Paragraph('Vérifiez que PM2 tourne : pm2 status. Redémarrez : pm2 restart techshow', table_cell_style)],
    [Paragraph('Erreur de connexion à la base', table_cell_style), 
     Paragraph('Vérifiez DATABASE_URL, les credentials MySQL, et que le service tourne : sudo systemctl status mysql', table_cell_style)],
    [Paragraph('Erreurs CORS', table_cell_style), 
     Paragraph('Configurez NEXTAUTH_URL correctement et vérifiez les headers Nginx', table_cell_style)],
    [Paragraph('Build qui échoue', table_cell_style), 
     Paragraph('Vérifiez les dépendances : npm ci. Supprimez node_modules et réinstallez', table_cell_style)],
    [Paragraph('Site lent', table_cell_style), 
     Paragraph('Activez le cache Nginx, optimisez les images, utilisez un CDN', table_cell_style)],
]

problems_table = Table(problems_data, colWidths=[6*cm, 8*cm])
problems_table.setStyle(TableStyle([
    ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#1F4E79')),
    ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
    ('BACKGROUND', (0, 1), (-1, 1), colors.white),
    ('BACKGROUND', (0, 2), (-1, 2), colors.HexColor('#F5F5F5')),
    ('BACKGROUND', (0, 3), (-1, 3), colors.white),
    ('BACKGROUND', (0, 4), (-1, 4), colors.HexColor('#F5F5F5')),
    ('BACKGROUND', (0, 5), (-1, 5), colors.white),
    ('BACKGROUND', (0, 6), (-1, 6), colors.HexColor('#F5F5F5')),
    ('GRID', (0, 0), (-1, -1), 0.5, colors.grey),
    ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ('LEFTPADDING', (0, 0), (-1, -1), 8),
    ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ('TOPPADDING', (0, 0), (-1, -1), 6),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
]))
story.append(problems_table)
story.append(Spacer(1, 18))

story.append(Paragraph('<b>7.2 Logs utiles</b>', h2_style))
story.append(Paragraph(
    'Consultez les logs pour diagnostiquer les problèmes :',
    body_style
))

code_logs = '''# Logs PM2
pm2 logs techshow

# Logs Nginx
sudo tail -f /var/log/nginx/error.log

# Logs système
journalctl -u nginx -f'''
story.append(Paragraph(code_logs.replace('\n', '<br/>'), code_style))

# ==================== 8. CHECKLIST ====================
story.append(Paragraph('<b>8. Checklist de Déploiement</b>', h1_style))
story.append(Spacer(1, 12))

story.append(Paragraph(
    'Utilisez cette checklist pour vous assurer que toutes les étapes ont été complétées :',
    body_style
))

checklist_data = [
    [Paragraph('<b>Étape</b>', table_header_style), Paragraph('<b>Commande/Action</b>', table_header_style), Paragraph('<b>Statut</b>', table_header_style)],
    [Paragraph('1. Préparation locale', table_cell_style), Paragraph('npm run build réussit sans erreur', table_cell_style), Paragraph('Non fait', table_cell_center)],
    [Paragraph('2. VPS configuré', table_cell_style), Paragraph('Node.js, PM2, Nginx installés', table_cell_style), Paragraph('Non fait', table_cell_center)],
    [Paragraph('3. Fichiers transférés', table_cell_style), Paragraph('Projet dans /var/www/techshow', table_cell_style), Paragraph('Non fait', table_cell_center)],
    [Paragraph('4. Dépendances installées', table_cell_style), Paragraph('npm install --production', table_cell_style), Paragraph('Non fait', table_cell_center)],
    [Paragraph('5. Base de données créée', table_cell_style), Paragraph('MySQL + migrations Prisma', table_cell_style), Paragraph('Non fait', table_cell_center)],
    [Paragraph('6. Variables d\'environnement', table_cell_style), Paragraph('.env.production configuré', table_cell_style), Paragraph('Non fait', table_cell_center)],
    [Paragraph('7. Application démarrée', table_cell_style), Paragraph('pm2 start + pm2 save', table_cell_style), Paragraph('Non fait', table_cell_center)],
    [Paragraph('8. Nginx configuré', table_cell_style), Paragraph('Reverse proxy vers port 3000', table_cell_style), Paragraph('Non fait', table_cell_center)],
    [Paragraph('9. SSL activé', table_cell_style), Paragraph('Certbot + HTTPS fonctionnel', table_cell_style), Paragraph('Non fait', table_cell_center)],
    [Paragraph('10. Tests finaux', table_cell_style), Paragraph('Site accessible, inscription fonctionne', table_cell_style), Paragraph('Non fait', table_cell_center)],
]

checklist_table = Table(checklist_data, colWidths=[5*cm, 6*cm, 3*cm])
checklist_table.setStyle(TableStyle([
    ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#1F4E79')),
    ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
    ('BACKGROUND', (0, 1), (-1, -1), colors.white),
    ('GRID', (0, 0), (-1, -1), 0.5, colors.grey),
    ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ('LEFTPADDING', (0, 0), (-1, -1), 8),
    ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ('TOPPADDING', (0, 0), (-1, -1), 6),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
]))
story.append(checklist_table)
story.append(Spacer(1, 24))

# Final notes
story.append(Paragraph('<b>Commandes utiles pour la maintenance</b>', h2_style))

code_maintenance = '''# Redémarrer l\'application
pm2 restart techshow

# Recharger Nginx après modification
sudo systemctl reload nginx

# Mettre à jour l\'application
cd /var/www/techshow
git pull
npm install
npm run build
pm2 restart techshow

# Sauvegarder la base
mysqldump -u techshow -p techshow > backup_$(date +%Y%m%d).sql'''
story.append(Paragraph(code_maintenance.replace('\n', '<br/>'), code_style))

# Build PDF
doc.build(story)
print(f"PDF généré avec succès : {output_path}")
