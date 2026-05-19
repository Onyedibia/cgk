import { Landmark, Phone, Mail, MapPin, Facebook, Youtube, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="main-footer" className="bg-[#1a1a1a] text-white/80 pt-16 pb-8 border-t-4 border-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Church Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-white">
              <Landmark className="h-8 w-8 text-secondary" />
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold">Chapel of Grace & Knowledge</span>
              </div>
            </div>
            <p className="text-sm italic leading-relaxed">
              Growing in Faith, Grounded in Word, Glowing in Grace. An Anglican community dedicated to spiritual maturity and kingdom service.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-white text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-secondary transition-colors underline-offset-4 hover:underline">Home</Link></li>
              <li><Link to="/sermons" className="hover:text-secondary transition-colors underline-offset-4 hover:underline">Sermons</Link></li>
              <li><Link to="/ministries" className="hover:text-secondary transition-colors underline-offset-4 hover:underline">Ministries</Link></li>
              <li><Link to="/diocese" className="hover:text-secondary transition-colors underline-offset-4 hover:underline">Diocesan Activities</Link></li>
              <li><Link to="/join" className="hover:text-secondary transition-colors underline-offset-4 hover:underline">Membership</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-white text-lg font-bold mb-4">Contact CGK</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary flex-shrink-0" />
                <span>12 Church Street, GRA Phase II, Lagos, Nigeria</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary flex-shrink-0" />
                <span>+234 (0) 801 234 5678</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary flex-shrink-0" />
                <span>admin@cgk-anglican.org</span>
              </div>
            </div>
          </div>

          {/* Socials */}
          <div className="space-y-4">
            <h3 className="font-serif text-white text-lg font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-danger transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-green-600 transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
            <div className="pt-4">
              <Link to="/admin" className="text-secondary text-xs uppercase tracking-widest hover:text-white transition-colors">
                Clerk Login →
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-xs">
          <p>© {new Date().getFullYear()} Chapel of Grace and Knowledge (CGK). All Rights Reserved. Diocesan Parish | Anglican Communion.</p>
        </div>
      </div>
    </footer>
  );
}
