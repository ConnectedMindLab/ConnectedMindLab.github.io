---
title: Contact
date: 2022-10-24

type: landing

sections:
  - block: contact
    content:
      title: Contact
      text: |-
        ConnectedMind Brain PT Studio
        예약 문의는 이메일로 주세요.
      email: eeueununn@gmail.com
      address:
        street: 삼성로72길 3 정현빌딩 6층
        city: 서울 강남구
        postcode: '06246'
        country: South Korea
        country_code: KR
      coordinates:
        latitude: '37.4954'
        longitude: '127.0617'
      directions: 서울 강남구 삼성로72길 3 정현빌딩 6층 (지하철 3호선 대치역 도보 약 5분)
      appointment_url: 'https://calendly.com'
      #contact_links:
      #  - icon: comments
      #    icon_pack: fas
      #    name: Discuss on Forum
      #    link: 'https://discourse.gohugo.io'
    
      # Automatically link email and phone or display as text?
      autolink: true
    
      # Email form provider
      form:
        provider: netlify
        formspree:
          id:
        netlify:
          # Enable CAPTCHA challenge to reduce spam?
          captcha: false
    design:
      columns: '1'

  - block: markdown
    content:
      title:
      subtitle: ''
      text:
    design:
      columns: '1'
      background:
        image: 
          filename: contact.jpg
          filters:
            brightness: 1
          parallax: false
          position: center
          size: cover
          text_color_light: true
      spacing:
        padding: ['20px', '0', '20px', '0']
      css_class: fullscreen
---
