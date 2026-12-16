const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const Course = require("../models/course-model");

exports.createCheckoutSession = async (req, res) => {
  try {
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
      success_url: `${process.env.CLIENT_URL}/payment-success?courseId=${course._id}`,
      cancel_url: `${process.env.CLIENT_URL}/course/${course._id}`,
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