import { Link } from 'react-router-dom'

const MailboxList = ({ mailboxes }) => {
  return (
    <div>
      <h2>All Mailboxes</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        {mailboxes.map((mailbox) => (
          <Link 
            key={mailbox._id} 
            to={`/mailboxes/${mailbox._id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="mail-box">
              <h3>Box {mailbox._id}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default MailboxList 