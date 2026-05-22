// Wish Model
const wishSchema = {
  title: String,
  description: String,
  userId: String,
  template: String,
  mood: String,
  occasion: String,
  media: Array,
  music: String,
  quote: String,
  isPublic: Boolean,
  slug: String,
  createdAt: Date,
  updatedAt: Date,
};

export default wishSchema;
