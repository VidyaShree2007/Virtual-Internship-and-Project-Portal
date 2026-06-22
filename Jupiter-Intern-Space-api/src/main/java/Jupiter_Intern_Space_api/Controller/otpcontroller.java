package Jupiter_Intern_Space_api.Controller;

import Jupiter_Intern_Space_api.service.OTPService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/otp")
@CrossOrigin(origins = "http://localhost:3000")
public class otpcontroller { @Autowired private OTPService otpService;

    @PostMapping("/send")
    public String sendOTP(@RequestBody Map<String, String> request) { otpService.sendOTP(request.get("email")); return "OTP sent"; }
    @PostMapping("/verify")
    public String verifyOTP(@RequestBody Map<String, String> request) { boolean verified = otpService.verifyOTP( request.get("email"),
            request.get("otp")
    );
        return verified ? "OTP verified" : "Invalid OTP"; } }
