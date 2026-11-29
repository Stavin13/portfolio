import { AsciiArt } from "@/components/ascii-art"
import { Award, Trophy, Flag } from "lucide-react"

export function CertificationsSection() {
  return (
    <div className="space-y-4">
      <AsciiArt art="certifications" />

      <div className="space-y-6">
        <div>
          <h3 className="text-primary font-bold mb-2 flex items-center">
            <Award className="h-4 w-4 mr-2" />
            Certifications
          </h3>
          <ul className="space-y-2 pl-6">
            <li className="flex items-start">
              <span className="text-primary mr-2">•</span>
              <div>
                <p className="font-medium">Certified AppSec Practitioner (CAP) v2 – SecOps Group</p>
                <p className="text-xs text-muted-foreground">Sep 2025</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">•</span>
              <div>
                <p className="font-medium">Certified Network Security Practitioner (CNSP) – SecOps Group</p>
                <p className="text-xs text-muted-foreground">Jan 2025</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">•</span>
              <div>
                <p className="font-medium">Leveraging AI for Threat Intelligence – LinkedIn</p>
                <p className="text-xs text-muted-foreground">Apr 2026</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">•</span>
              <div>
                <p className="font-medium">AI in Risk Management &amp; Fraud Detection – LinkedIn</p>
                <p className="text-xs text-muted-foreground">Apr 2026</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">•</span>
              <div>
                <p className="font-medium">Cybersecurity Job Simulations – AIG, Tata, Mastercard / Forage</p>
                <p className="text-xs text-muted-foreground">Sep 2024</p>
              </div>
            </li>
          </ul>
        </div>

      </div>
    </div>
  )
}
