import { createRegistrationInvitation, REGISTRATION_MAX_VALIDITY_SECONDS } from '../../api/_lib/classroom-invitation.js'

const [email, duration = '48', ...extra] = process.argv.slice(2)
const hours = Number(duration)
if (!email || extra.length || !Number.isInteger(hours) || hours < 1 || hours * 3600 > REGISTRATION_MAX_VALIDITY_SECONDS) {
  console.error('Gunakan: node scripts/classroom/issue-registration-invite.mjs <email-peserta> [1–168 jam]')
  process.exit(1)
}

const now = Math.floor(Date.now() / 1000)
try {
  const invite = createRegistrationInvitation({
    email,
    secret: process.env.AIRI_REGISTRATION_SECRET,
    now,
    expiresAt: now + hours * 3600,
  })
  console.log(invite)
}
catch (error) {
  console.error(error instanceof TypeError
    ? 'Periksa alamat email peserta dan masa berlaku undangan.'
    : 'Kunci AIRI_REGISTRATION_SECRET belum disetel dengan benar.')
  process.exitCode = 1
}
