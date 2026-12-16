const Stripe = require("stripe");
const Course = require("../models/course-model");

exports.createCheckoutSession = async (req, res) => {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(503).json({ status: "error", message: "Payments are not configured yet" });
    }
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
    const clientUrl = process.env.CLIENT_URL || `${req.protocol}://${req.get("host")}`;
    const course = await Course.findById(req.body.courseId);
    if (!course) {
      return res.status(404).json({ status: "error", message: "Course not found" });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: course.title },
            unit_amount: Math.round(course.price * 100),
          },
          quantity: 1,
        },
      ],
      success_url: `${clientUrl}/payment-success?courseId=${course._id}`,
      cancel_url: `${clientUrl}/course/${course._id}`,
      metadata: {
        courseId: course._id.toString(),
        studentId: req.user.id.toString(),
      },
    });

    res.status(200).json({ status: "success", url: session.url });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};
